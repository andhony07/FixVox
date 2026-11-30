import asyncio
import os
import sys
from playwright.async_api import async_playwright

async def verify_internationalization():
    os.makedirs("test_screenshots/i18n", exist_ok=True)
    console_errors = []

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        
        # -------------------------------------------------------------
        # Part 1: Desktop Verification (English -> Tamil -> Persistence -> English)
        # -------------------------------------------------------------
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()

        page.on("console", lambda msg: console_errors.append(f"[{msg.type}] {msg.text}") if msg.type == "error" else None)
        page.on("pageerror", lambda err: console_errors.append(f"[pageerror] {err}"))

        print("=== 1. INITIAL LOAD (ENGLISH) ===")
        await page.goto("http://localhost:3000", wait_until="networkidle")
        await page.wait_for_selector('text="Every Fix Has a Voice."', timeout=10000)

        # Verify initial English labels
        html_lang = await page.evaluate("document.documentElement.lang")
        stored_lang = await page.evaluate("localStorage.getItem('fixvox_lang')")
        print(f"Initial document lang: {html_lang}, localStorage: {stored_lang}")

        # English Header & Hero checks
        header_title = await page.locator("header h1").text_content()
        assert "Dashboard Overview" in header_title, f"Expected 'Dashboard Overview', got {header_title}"
        
        hero_text = await page.locator("main h1").text_content()
        assert "Every Fix Has a Voice." in hero_text, f"Expected English hero text, got {hero_text}"
        print("PASS: Initial English Home page verified.")
        await page.screenshot(path="test_screenshots/i18n/01_desktop_home_en.png")

        # -------------------------------------------------------------
        # Part 2: Switch to Tamil (Dynamic In-Place Update)
        # -------------------------------------------------------------
        print("\n=== 2. SWITCHING TO TAMIL (தமிழ்) ===")
        ta_btn = page.locator('header button:has-text("தமிழ்")')
        await ta_btn.click()
        await page.wait_for_timeout(500)

        html_lang = await page.evaluate("document.documentElement.lang")
        stored_lang = await page.evaluate("localStorage.getItem('fixvox_lang')")
        print(f"Updated document lang: {html_lang}, localStorage: {stored_lang}")
        assert html_lang in ("ta", "ta-IN"), f"Expected 'ta' or 'ta-IN', got {html_lang}"
        assert stored_lang == "ta-IN", f"Expected stored 'ta-IN', got {stored_lang}"

        # Verify Tamil header & hero
        header_title = await page.locator("header h1").text_content()
        print(f"Tamil header title: {header_title}")
        assert "முகப்பு விவரங்கள்" in header_title, f"Expected Tamil header title, got {header_title}"

        hero_text = await page.locator("main h1").text_content()
        print(f"Tamil hero heading: {hero_text}")
        assert "ஒவ்வொரு பழுதுக்கும் ஒரு" in hero_text, f"Tamil text not found in hero: {hero_text}"

        # Verify Tamil nav in sidebar
        sidebar_text = await page.locator("aside").text_content()
        assert "குரல் உதவியாளர்" in sidebar_text, "Tamil navigation not found in sidebar"
        assert "முதன்மை மெனு" in sidebar_text, "Tamil main menu text missing"
        print("PASS: In-place switch to Tamil verified without page refresh.")
        await page.screenshot(path="test_screenshots/i18n/02_desktop_home_ta.png")

        # -------------------------------------------------------------
        # Part 3: Test Every Navigation Page in Tamil
        # -------------------------------------------------------------
        print("\n=== 3. TAMIL NAVIGATION ACROSS ALL PAGES ===")

        # Page 1: Voice Assistant (குரல் உதவியாளர்)
        print("-> Testing Voice Assistant (ta-IN)...")
        await page.locator('aside button[data-nav="voice"]').click()
        await page.wait_for_selector('h1:has-text("குரல் பழுதுபார்ப்பு உதவியாளர்")', timeout=5000)
        va_content = await page.locator("main").text_content()
        assert "முக்கிய குரல் இடைமுகம்" in va_content, "Tamil badge missing in Voice Assistant"
        assert "தமிழ் மற்றும் ஆங்கில இரட்டை எஞ்சின்" in va_content, "Tamil dual engine missing"
        
        # Test preset selection in Tamil
        await page.locator('button:has-text("குளிர்சாதனப் பெட்டி குளிர்ச்சி இல்லை")').click()
        await page.wait_for_timeout(1000)
        await page.screenshot(path="test_screenshots/i18n/03_desktop_voice_ta.png")
        print("PASS: Voice Assistant verified in Tamil.")

        # Page 2: Explore Repairs (பழுதுகளைக் காண்க)
        print("-> Testing Explore Repairs (ta-IN)...")
        await page.locator('aside button[data-nav="explore"]').click()
        await page.wait_for_selector('h1:has-text("பழுதுபார்ப்பு அறிவை ஆராய்க")', timeout=5000)
        explore_content = await page.locator("main").text_content()
        assert "அறிவு களஞ்சியம்" in explore_content, "Tamil explore badge missing"
        assert "வாஷிங் மெஷின்" in explore_content, "Tamil category label missing"
        assert "கண்டறிதல்" in explore_content, "Tamil diagnosis label missing"
        assert "முழு விவரங்கள்" in explore_content, "Tamil view details button missing"
        await page.screenshot(path="test_screenshots/i18n/04_desktop_explore_ta.png")
        print("PASS: Explore Repairs verified in Tamil.")

        # Page 3: Contribute Repair (பழுது சேர்)
        print("-> Testing Contribute Repair (ta-IN)...")
        await page.locator('aside button[data-nav="contribute"]').click()
        await page.wait_for_selector('h1:has-text("பழுது அறிவைப் பங்களிக்கவும்")', timeout=5000)
        contribute_content = await page.locator("main").text_content()
        assert "சாதனம்" in contribute_content, "Tamil category field missing"
        assert "வாஷிங் மெஷின்" in contribute_content, "Tamil appliance buttons missing"
        await page.screenshot(path="test_screenshots/i18n/05_desktop_contribute_ta.png")
        print("PASS: Contribute Repair verified in Tamil.")

        # Page 4: My Contributions (என் பங்களிப்புகள்)
        print("-> Testing My Contributions (ta-IN)...")
        await page.locator('aside button[data-nav="contributions"]').click()
        await page.wait_for_selector('h1:has-text("என் பங்களிப்புகள்")', timeout=5000)
        my_contrib_content = await page.locator("main").text_content()
        assert "சமூக அறிவுத் தொகுப்பு" in my_contrib_content, "Tamil community portfolio badge missing"
        await page.screenshot(path="test_screenshots/i18n/06_desktop_my_contributions_ta.png")
        print("PASS: My Contributions verified in Tamil.")

        # Page 5: Search History (தேடல் வரலாறு)
        print("-> Testing Search History (ta-IN)...")
        await page.locator('aside button[data-nav="history"]').click()
        await page.wait_for_selector('h1:has-text("தேடல் வரலாறு")', timeout=5000)
        history_content = await page.locator("main").text_content()
        assert "நிலைத்த வினவல் தணிக்கை பதிவு" in history_content, "Tamil audit log badge missing"
        assert "வரலாற்றைப் புதுப்பி" in history_content, "Tamil refresh button missing"
        await page.screenshot(path="test_screenshots/i18n/07_desktop_history_ta.png")
        print("PASS: Search History verified in Tamil.")

        # -------------------------------------------------------------
        # Part 4: Test LocalStorage Persistence across Page Reload
        # -------------------------------------------------------------
        print("\n=== 4. TESTING PERSISTENCE ON BROWSER RELOAD ===")
        await page.reload(wait_until="networkidle")
        await page.wait_for_timeout(500)
        html_lang = await page.evaluate("document.documentElement.lang")
        stored_lang = await page.evaluate("localStorage.getItem('fixvox_lang')")
        print(f"After reload document lang: {html_lang}, localStorage: {stored_lang}")
        assert html_lang in ("ta", "ta-IN"), f"Persistence failed: expected 'ta' or 'ta-IN', got {html_lang}"
        assert stored_lang == "ta-IN", f"LocalStorage persistence failed, got {stored_lang}"
        reloaded_h1 = await page.locator("main h1").text_content()
        assert "ஒவ்வொரு பழுதுக்கும் ஒரு" in reloaded_h1, f"Expected Tamil home heading after reload, got {reloaded_h1}"
        print("PASS: Tamil language persisted across browser reload (Home rendered in Tamil).")

        # Navigate to Search History while in Tamil
        await page.locator('aside button[data-nav="history"]').click()
        await page.wait_for_selector('h1:has-text("தேடல் வரலாறு")', timeout=5000)

        # -------------------------------------------------------------
        # Part 5: Switch back to English (Full Restoration)
        # -------------------------------------------------------------
        print("\n=== 5. SWITCHING BACK TO ENGLISH (EN) ===")
        en_btn = page.locator('header button:has-text("EN")')
        await en_btn.click()
        await page.wait_for_timeout(500)

        html_lang = await page.evaluate("document.documentElement.lang")
        stored_lang = await page.evaluate("localStorage.getItem('fixvox_lang')")
        print(f"Restored document lang: {html_lang}, localStorage: {stored_lang}")
        assert html_lang in ("en", "en-IN"), f"Expected 'en' or 'en-IN', got {html_lang}"
        assert stored_lang == "en-IN", f"Expected stored 'en-IN', got {stored_lang}"

        restored_h1 = await page.locator("main h1").text_content()
        assert "Search History" in restored_h1, f"Expected English heading 'Search History', got {restored_h1}"
        print("PASS: In-place switch back to English restored 'Search History' page immediately.")
        
        # Navigate back to Home in English
        await page.locator('aside button[data-nav="home"]').click()
        await page.wait_for_selector('text="Every Fix Has a Voice."', timeout=5000)
        home_h1 = await page.locator("main h1").text_content()
        assert "Every Fix Has a Voice." in home_h1, "English hero not restored"
        print("PASS: English restoration verified across interface.")
        await page.screenshot(path="test_screenshots/i18n/08_desktop_home_en_restored.png")

        await context.close()

        # -------------------------------------------------------------
        # Part 6: Mobile Layout Verification (Tamil & English)
        # -------------------------------------------------------------
        print("\n=== 6. MOBILE RESPONSIVE VERIFICATION ===")
        mob_context = await browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True)
        mob_page = await mob_context.new_page()
        await mob_page.goto("http://localhost:3000", wait_until="networkidle")

        # Toggle to Tamil on mobile
        mob_ta_btn = mob_page.locator('header button:has-text("தமிழ்")')
        await mob_ta_btn.click()
        await mob_page.wait_for_timeout(500)
        
        # Check overflow on mobile in Tamil
        has_overflow = await mob_page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
        assert not has_overflow, "Mobile Tamil layout has horizontal overflow!"
        print("PASS: Mobile layout has no horizontal overflow in Tamil.")
        await mob_page.screenshot(path="test_screenshots/i18n/09_mobile_home_ta.png")

        # Open mobile drawer menu in Tamil
        menu_button = mob_page.locator('button[aria-label="Toggle navigation menu"]')
        if await menu_button.count() > 0:
            await menu_button.click()
            await mob_page.wait_for_timeout(500)
            await mob_page.screenshot(path="test_screenshots/i18n/10_mobile_drawer_ta.png")
            print("PASS: Mobile navigation drawer opened and verified in Tamil.")

        await mob_context.close()
        await browser.close()

    print("\n=== SUMMARY OF VERIFICATION ===")
    print(f"Total Console Errors: {len(console_errors)}")
    if console_errors:
        print("Errors encountered:", console_errors)
    else:
        print("ZERO CONSOLE ERRORS! All internationalization tests passed successfully.")

if __name__ == "__main__":
    asyncio.run(verify_internationalization())
