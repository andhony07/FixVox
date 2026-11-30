"""Seed data for the FixVox demo.

The seed runs once on first startup (when the repairs table is empty) so the
search box has useful results immediately. Categories are deliberately broad
so the UI filters stay simple.
"""

from __future__ import annotations

from .models import count_repairs, create_repair

SEED_REPAIRS: list[dict] = [
    {
        "title": "Fix a Wobbling Ceiling Fan",
        "category": "Household",
        "problem_keywords": "ceiling fan wobbles wobble wobbly shaking unbalanced noisy",
        "steps": [
            "Turn off the fan and switch off its circuit breaker before touching any part.",
            "Check that all blade screws are snug, but do not overtighten them.",
            "Use a fan balance kit or swap two blades to see whether the wobble moves.",
            "Inspect the ceiling mount and downrod for loose screws or a worn rubber isolator.",
            "Restore power and test on low speed; if the wobble remains, call a qualified electrician.",
        ],
        "tools": ["Step ladder", "Screwdriver", "Fan balance kit", "Clean cloth"],
        "safety_note": "Always cut power at the breaker, not just the wall switch. Never work on a fan while it is still spinning or while the ceiling mount feels loose.",
    },
    {
        "title": "Stop a Dripping Faucet",
        "category": "Plumbing",
        "problem_keywords": "dripping faucet leak tap water drip washer cartridge",
        "steps": [
            "Shut off the water supply valves under the sink and open the faucet to release pressure.",
            "Plug the drain and place a towel down so small parts cannot fall in.",
            "Remove the handle screw and handle, then carefully expose the cartridge or washer.",
            "Match the old part at a hardware store and install the replacement with silicone grease.",
            "Reassemble the faucet, restore the water, and run it for a minute to check for leaks.",
        ],
        "tools": ["Adjustable wrench", "Screwdriver", "Replacement cartridge or washer", "Towel", "Silicone grease"],
        "safety_note": "Water may still be warm. Close the supply valves fully and test for pressure before removing the handle.",
    },
    {
        "title": "Reset a Tripped Circuit Breaker",
        "category": "Electrical",
        "problem_keywords": "breaker tripped power outage electrical circuit panel reset",
        "steps": [
            "Unplug appliances on the affected circuit and turn off the light switches.",
            "Locate the breaker panel and identify the tripped breaker, usually sitting between ON and OFF.",
            "Push the breaker firmly to OFF, then back to ON.",
            "Restore loads one at a time and watch for another trip.",
            "If the breaker trips again immediately, stop and call a licensed electrician.",
        ],
        "tools": ["Flashlight", "Dry hands", "Breaker panel label"],
        "safety_note": "Never stand in water or touch the panel with wet hands. Do not force a breaker or replace it with a larger one. Repeated trips can mean a wiring fault.",
    },
    {
        "title": "Replace a Bicycle Tire Tube",
        "category": "Vehicle",
        "problem_keywords": "bicycle bike tire flat tube puncture leak wheel",
        "steps": [
            "Deflate the tire completely and remove the wheel from the bike.",
            "Insert tire levers under the bead and work around the rim to free one side.",
            "Pull the old tube out and run a finger around the inside of the tire to find the cause.",
            "Install the new tube with a little air in it, then reseat the tire bead by hand.",
            "Inflate to the pressure printed on the tire sidewall and check that the bead is even.",
        ],
        "tools": ["Tire levers", "Bicycle pump", "Replacement tube", "Wheel wrench"],
        "safety_note": "Inspect the rim and tire for sharp objects before installing the new tube. Do not use a screwdriver as a tire lever; it can damage the rim or tube.",
    },
    {
        "title": "Unclog a Slow Drain",
        "category": "Plumbing",
        "problem_keywords": "clogged drain sink slow water clog hair bathroom",
        "steps": [
            "Remove the drain stopper and clear hair or soap scum from the opening.",
            "Pour a pot of hot, not boiling, water down the drain and wait a few minutes.",
            "Use a plunger with the overflow covered to create suction.",
            "If water still stands, feed a drain snake through the trap and pull the blockage out.",
            "Flush with hot water and run the tap for a minute to confirm the drain is clear.",
        ],
        "tools": ["Plunger", "Drain snake", "Bucket", "Gloves", "Hot water"],
        "safety_note": "Avoid chemical drain cleaners, especially before using a plunger or snake. They can splash and damage pipes. Never remove a drain trap without a bucket underneath.",
    },
    {
        "title": "Fix a Squeaky Door Hinge",
        "category": "Household",
        "problem_keywords": "squeaky door hinge squeak noise creak lubricate",
        "steps": [
            "Open and close the door slowly to identify which hinge is squeaking.",
            "Wipe dust and old grease from the hinge pin and surrounding metal.",
            "Apply a small amount of lubricant to the top of the hinge pin and work the door back and forth.",
            "Wipe away excess lubricant so it does not drip onto the floor.",
            "Tighten any loose hinge screws; if the screw holes are stripped, use a longer screw or a wooden toothpick and glue.",
        ],
        "tools": ["Screwdriver", "Hinge lubricant", "Clean cloth", "Paper towel"],
        "safety_note": "Keep fingers clear of the hinge gap while moving the door. Support the door if several screws are loose so it cannot fall.",
    },
    {
        "title": "Bleed a Radiator",
        "category": "Home Heating",
        "problem_keywords": "radiator cold bleeding air heat heating vent valve",
        "steps": [
            "Turn off the heating system and let the radiators cool for at least 30 minutes.",
            "Find the bleed valve at the top of the radiator and place a cloth or bowl underneath.",
            "Open the valve slowly with a radiator key and listen for escaping air.",
            "Close the valve as soon as water starts to dribble out steadily.",
            "Check the boiler pressure and top it up if the gauge has dropped below the manufacturer's range.",
        ],
        "tools": ["Radiator key", "Cloth", "Small bowl", "Gloves"],
        "safety_note": "Water and metal can be very hot. Wear gloves and never open a bleed valve while the heating system is running. If pressure stays low, call a heating engineer.",
    },
    {
        "title": "Replace a Smoke Detector Battery",
        "category": "Safety",
        "problem_keywords": "smoke detector chirping battery beep alarm replace",
        "steps": [
            "Stand on a stable step stool and twist or unclip the detector from its base.",
            "Remove the old battery and note its type and orientation.",
            "Install a fresh battery of the same type and press it fully into the terminals.",
            "Press the test button until the alarm sounds, then reattach the detector to the base.",
            "Test every detector in the home monthly and replace batteries at least once a year.",
        ],
        "tools": ["Step stool", "Replacement battery", "Detector manual"],
        "safety_note": "Never disable a smoke detector to stop a chirp. If the alarm does not sound after a fresh battery, replace the detector. Keep the ladder away from the top step.",
    },
    {
        "title": "Patch a Drywall Hole",
        "category": "Household",
        "problem_keywords": "drywall hole wall patch crack repair plaster",
        "steps": [
            "Clean loose dust and crumbled drywall from around the hole.",
            "For a small hole, apply spackle with a putty knife; for a larger hole, glue a backing piece behind the wall.",
            "Apply patch material in thin layers and let each layer dry fully.",
            "Sand the patch smooth and wipe away dust with a damp cloth.",
            "Prime and paint the patch so it blends with the surrounding wall.",
        ],
        "tools": ["Drywall patch kit", "Putty knife", "Sandpaper", "Dust mask", "Primer and paint"],
        "safety_note": "Wear a dust mask when sanding and keep a vacuum nearby. Check for electrical wires or pipes before cutting a larger opening.",
    },
    {
        "title": "Jump-Start a Car Battery",
        "category": "Vehicle",
        "problem_keywords": "car battery dead jump start jumper cables vehicle",
        "steps": [
            "Park the working vehicle close enough for the cables to reach and turn both engines off.",
            "Connect one red clamp to the positive terminal of the dead battery.",
            "Connect the other red clamp to the positive terminal of the good battery.",
            "Connect one black clamp to the negative terminal of the good battery and the other to a bare metal ground on the dead car.",
            "Start the good car, then the dead car, and remove the cables in reverse order once it is running.",
        ],
        "tools": ["Jumper cables", "Safety glasses", "Working vehicle"],
        "safety_note": "Never connect the final black clamp to the dead battery's negative terminal; use a metal ground away from the battery. Keep cables away from moving belts and fans. Do not jump-start a battery that is cracked, leaking, or frozen.",
    },
    {
        "title": "Replace a Car Cabin Air Filter",
        "category": "Vehicle",
        "problem_keywords": "car cabin air filter smell air conditioning musty vent",
        "steps": [
            "Check the owner's manual for the filter location, usually behind the glovebox or under the hood.",
            "Open the glovebox and release the stop tabs so it can swing down.",
            "Remove the filter cover and slide the old filter out, noting the airflow arrow.",
            "Install the new filter with the arrow pointing in the same direction.",
            "Reinstall the cover and glovebox, then run the fan on high to check airflow.",
        ],
        "tools": ["Replacement cabin filter", "Screwdriver", "Owner's manual"],
        "safety_note": "No need to disconnect the battery for this job. Handle the glovebox carefully so the plastic hinges do not crack in cold weather.",
    },
    {
        "title": "Fix a Leaky Toilet Tank",
        "category": "Plumbing",
        "problem_keywords": "toilet leak tank running flapper water bill",
        "steps": [
            "Shut off the water supply valve behind the toilet and flush to empty the tank.",
            "Sponge out the remaining water and inspect the flapper and its seat for wear or debris.",
            "Replace the flapper with a matching model and reconnect the chain with a little slack.",
            "Turn the water back on and let the tank fill.",
            "Watch for leaks for several minutes and adjust the float if the water runs into the overflow tube.",
        ],
        "tools": ["Replacement flapper", "Sponge", "Adjustable wrench", "Bucket"],
        "safety_note": "Do not overtighten plastic tank bolts; they can crack the tank. If the leak is at the base of the toilet, stop and call a plumber.",
    },
    {
        "title": "Replace a Light Switch",
        "category": "Electrical",
        "problem_keywords": "light switch broken replace electrical wiring toggle",
        "steps": [
            "Turn off the circuit breaker that controls the light and confirm the switch is dead with a voltage tester.",
            "Remove the switch plate and unscrew the switch from the box.",
            "Take a photo of the wire connections before disconnecting anything.",
            "Connect the wires to the new switch in the same order and tighten the terminals.",
            "Fold the wires back into the box, reinstall the switch and plate, then restore power and test.",
        ],
        "tools": ["Screwdriver", "Voltage tester", "Wire strippers", "New switch"],
        "safety_note": "Confirm power is off at the breaker and test every wire before touching it. If the box contains aluminum wiring or you are unsure which wire is which, call a licensed electrician.",
    },
    {
        "title": "Seal a Drafty Window",
        "category": "Home",
        "problem_keywords": "drafty window cold air leak weatherstripping caulk winter",
        "steps": [
            "On a windy day, feel around the window frame to locate the draft.",
            "Clean the frame and sill so new weatherstripping will stick.",
            "Apply foam or rubber weatherstripping to the moving sash and check that the window still latches.",
            "Fill fixed gaps with exterior-rated caulk and smooth it with a wet finger.",
            "Close the window and recheck for drafts; add a storm window or insulating film if needed.",
        ],
        "tools": ["Weatherstripping", "Caulk gun", "Utility knife", "Clean cloth"],
        "safety_note": "Use a stable ladder and do not lean out of the window. Choose exterior-rated caulk for outside gaps and keep utility knives closed when not in use.",
    },
]


def seed_database() -> int:
    """Insert seed repairs when the database is empty. Returns rows inserted."""
    if count_repairs() > 0:
        return 0

    for repair in SEED_REPAIRS:
        create_repair(
            title=repair["title"],
            category=repair["category"],
            problem_keywords=repair["problem_keywords"],
            steps=repair["steps"],
            tools=repair["tools"],
            safety_note=repair["safety_note"],
            source="seed",
        )
    return len(SEED_REPAIRS)
