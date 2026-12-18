"""Exercise the wing selectors and film destinations without loading external media.

Run against the local preview or pass the GitHub Pages URL as the first argument.
"""
import sys
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright


BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8789/").split("#")[0]
BROCHURE = "https://doc.squareyards.com/ProjectKnowledge/Brochure_527996ee6f824460b0892adc41d1f450.pdf"
VIEW = "https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1751979735_brochure.pdf"
# Brochure pairs in left-to-right order. Crest E1 and E2 vary with the tier.
PLANS = {
    "one": (BROCHURE, 60, "W1 W2 N1 N2 E1 E2", "334434"),
    "view": (VIEW, 35, "A1 A2 B1 B2 C1 C2", "434343"),
    "crest": (BROCHURE, 64, "E1 E1 E2 E2 E3 W1 W2", "3443343"),
}
FILMS = {
    ("one", 51): "IdTJl1jaCjY",
    ("one", 76): "-SbPAbbfdfY",
    ("view", 42): "iGA30b4hh9M",
    ("crest", 30): "mAY65quJhr0",
}


def activate(locator, mobile):
    locator.tap() if mobile else locator.click()


def select_wing(page, mobile, tower, index):
    pdf, first_page, codes, beds = PLANS[tower]
    code = codes.split()[index]
    # Click the visible lettering. A curved wing's bounding box can include other units.
    label = page.locator(f'.lot[data-action="plan:{index}"] text')
    label.scroll_into_view_if_needed()
    assert label.text_content() == code
    box = label.bounding_box()
    point = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    page.touchscreen.tap(*point) if mobile else page.mouse.click(*point)
    active = page.locator('.lot.on[aria-pressed="true"]').get_attribute("data-action")
    assert active == f"plan:{index}", (tower, code, point, active)
    assert page.locator(".keyInfo h3").inner_text() == f"{code} · {beds[index]} bedrooms"
    assert page.locator(".keyInfo small").inner_text() == ("Left", "Right")[index % 2] + " drawing"
    url = page.locator(".keyInfo a").get_attribute("href")
    assert url == f"{pdf}#page={first_page + index // 2}", (code, url)
    state = parse_qs(urlsplit(page.url).fragment)
    assert int(state.get("item", ["0"])[0]) == index, page.url


def check_plans(page, mobile):
    activate(page.locator('nav [data-action="plans"]'), mobile)
    for tower, (_, _, codes, _) in PLANS.items():
        activate(page.locator(f'#panel [data-action="switch:{tower}"]'), mobile)
        assert page.locator("#panel .plan").count() == len(codes.split())
        if tower == "crest":
            for tier, units in [(1, [3, 4, 1]), (0, [2, 4, 5, 6, 0])]:
                activate(page.locator(".tiers button").nth(tier), mobile)
                for index in units:
                    select_wing(page, mobile, tower, index)
                    assert page.locator(".tiers.high").count() == tier, (tier, index)
        else:
            for index in [1, 2, 3, 4, 5, 0]:
                select_wing(page, mobile, tower, index)
    print("PASS 19 brochure choices, bedroom counts, drawing sides and both Crest tiers")


def check_video(page, video, start=0):
    player = urlsplit(page.locator(".screen iframe").get_attribute("src"))
    assert player.hostname == "www.youtube-nocookie.com" and player.path == "/embed/" + video, player
    assert parse_qs(player.query)["start"] == [str(start)], player
    external = urlsplit(page.locator(".cinema a").get_attribute("href"))
    assert parse_qs(external.query) == {"v": [video], "t": [str(start)]}, external


def check_films(page, mobile):
    for (tower, level), video in FILMS.items():
        page.goto(f"{BASE}#tower={tower}&level={level}&section=floor")
        page.locator(f'#scene[data-tower="{tower}"][data-floor="{level}"]').wait_for()
        activate(page.locator('#panel[data-section="floor"] [data-action^="watch:"]'), mobile)
        check_video(page, video)
    page.goto(BASE + "#section=amenities")
    activate(page.locator('#panel [data-action^="amenityFilm:"]'), mobile)
    check_video(page, "fEgkfLG5oOw", 28)
    assert "start=28" in page.url
    page.reload()
    check_video(page, "fEgkfLG5oOw", 28)
    print("PASS four residence film destinations and amenity timestamp after reload")


def run(browser, mobile):
    page = browser.new_page(
        viewport={"width": 390, "height": 844} if mobile else {"width": 1440, "height": 900},
        is_mobile=mobile, has_touch=mobile,
    )
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    # Test navigation and embedded addresses independently of YouTube availability.
    origin = urlsplit(BASE).netloc
    page.route("**/*", lambda route: route.continue_()
               if urlsplit(route.request.url).netloc == origin else route.abort())
    try:
        print("Testing touch" if mobile else "Testing desktop")
        page.goto(BASE)
        check_plans(page, mobile)
        check_films(page, mobile)
        assert not errors, errors
    finally:
        page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch()
        for emulate_touch in (False, True):
            run(chromium, emulate_touch)
        chromium.close()
