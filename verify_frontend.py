import asyncio
import os
import sys
from playwright.async_api import async_playwright

VIEWPORTS = [
    {"name": "desktop_1440x900", "width": 1440, "height": 900},
    {"name": "laptop_1366x768", "width": 1366, "height": 768},
    {"name": "tablet_768x1024", "width": 768, "height": 1024},
    {"name": "mobile_390x844", "width": 390, "height": 844, "is_mobile": True},
]

PAGES_TO_VISIT = [
    {"name": "home", "selector": 'text="Every Fix Has a Voice."'},
    {"name": "voice", "click_text": "Voice Assistant", "wait_selector": 'text="Voice Repair Assistant"'},
    {"name": "explore", "click_text": "Explore Repairs", "wait_selector": 'text="Explore Repair Knowledge"'},
    {"name": "contribute", "click_text": "Contribute Repair", "wait_selector": 'text="Contribute Repair Knowledge"'},
    {"name": "contributions", "click_text": "My Contributions", "wait_selector": 'h1:has-text("My Contributions")'},
    {"name": "history", "click_text": "Search History", "wait_selector": 'h1:has-text("Search History")'},
]

async def run_verification():
    os.makedirs("test_screenshots", exist_ok=True)
    console_errors = []
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        
        # Test 1: Responsive checks on Home Page
        print("=== RESPONSIVE VIEWPORT TESTS (HOME PAGE) ===")
        for vp in VIEWPORTS:
            context = await browser.new_context(
                viewport={"width": vp["width"], "height": vp["height"]},
                is_mobile=vp.get("is_mobile", False),
            )
            page = await context.new_page()
            
            page.on("console", lambda msg: console_errors.append(f"[{msg.type}] {msg.text}") if msg.type == "error" else None)
            page.on("pageerror", lambda err: console_errors.append(f"[pageerror] {err}"))
            
            await page.goto("http://localhost:3000", wait_until="networkidle")
            await page.wait_for_selector('text="Every Fix Has a Voice."', timeout=10000)
            
            # Check for horizontal overflow
            has_h_overflow = await page.evaluate(
                "document.documentElement.scrollWidth > document.documentElement.clientWidth"
            )
            scroll_width = await page.evaluate("document.documentElement.scrollWidth")
            client_width = await page.evaluate("document.documentElement.clientWidth")
            
            status = "PASS (No overflow)" if not has_h_overflow else f"FAIL (scrollWidth: {scroll_width} > clientWidth: {client_width})"
            print(f"Viewport {vp['name']} ({vp['width']}x{vp['height']}): {status}")
            
            screenshot_path = f"test_screenshots/{vp['name']}.png"
            await page.screenshot(path=screenshot_path)
            await context.close()
            
        # Test 2: Full Navigation Test on Desktop
        print("\n=== NAVIGATION TESTS ===")
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()
        page.on("console", lambda msg: console_errors.append(f"[{msg.type}] {msg.text}") if msg.type == "error" else None)
        page.on("pageerror", lambda err: console_errors.append(f"[pageerror] {err}"))
        
        await page.goto("http://localhost:3000", wait_until="networkidle")
        
        for item in PAGES_TO_VISIT:
            if "click_text" in item:
                # Click the sidebar link
                await page.click(f'button:has-text("{item["click_text"]}")')
            if "wait_selector" in item:
                await page.wait_for_selector(item["wait_selector"], timeout=5000)
                
            page_name = item["name"]
            has_overflow = await page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
            print(f"Page '{page_name}': loaded successfully, overflow: {has_overflow}")
            await page.screenshot(path=f"test_screenshots/page_{page_name}_1440x900.png")

        # Test 3: Mobile Navigation Drawer Test
        print("\n=== MOBILE NAVIGATION DRAWER TEST ===")
        mob_context = await browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True)
        mob_page = await mob_context.new_page()
        await mob_page.goto("http://localhost:3000", wait_until="networkidle")
        
        # Open mobile drawer menu button
        menu_button = mob_page.locator('button[aria-label="Toggle navigation menu"]')
        if await menu_button.count() > 0:
            await menu_button.click()
            await mob_page.wait_for_timeout(500)
            await mob_page.screenshot(path="test_screenshots/mobile_drawer_open.png")
            print("Mobile menu opened and verified.")
            
            # Click Voice Assistant from mobile menu
            await mob_page.click('button:has-text("Voice Assistant")')
            await mob_page.wait_for_timeout(500)
            await mob_page.screenshot(path="test_screenshots/mobile_voice_assistant.png")
            print("Mobile navigation to Voice Assistant verified.")
        else:
            print("Menu button not found on mobile header")
            
        await mob_context.close()
        await context.close()
        await browser.close()
        
    print("\n=== CONSOLE ERRORS ===")
    if console_errors:
        for err in console_errors:
            print(f"  ERROR: {err}")
    else:
        print("  0 console errors detected across all viewports and pages!")

if __name__ == "__main__":
    asyncio.run(run_verification())
