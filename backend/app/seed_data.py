import json
import sqlite3
from datetime import datetime, timezone
from backend.app.database import get_db_connection

SAMPLE_REPAIRS = [
    {
        "appliance_name": "Front Load Washing Machine",
        "appliance_category": "Washing Machine",
        "brand": "LG / Generic Inverter",
        "reported_problem": "Washing machine is running, but water is not draining. Display shows OE / E20 error code.",
        "symptoms": [
            "Water remains standing in the drum after wash cycle",
            "Drain pump motor hums or buzzes but no water is discharged",
            "Error code OE or E20 displayed on panel",
            "Door lock will not release due to high water level"
        ],
        "possible_diagnosis": "Drain pump coin trap / lint filter clogged with debris (coins, hairpins, lint) or damaged pump impeller.",
        "repair_steps": [
            "Disconnect the appliance from the 230V AC mains wall socket.",
            "Open the small access hatch located at the bottom-right front of the machine.",
            "Pull out the small black emergency drain hose, place a shallow pan underneath, uncork the plug, and drain standing water completely.",
            "Turn the round coin filter cap counter-clockwise to unscrew and pull it out.",
            "Clean all lint, coins, and foreign debris from the filter mesh and housing chamber.",
            "Use a flashlight to inspect the pump impeller inside the chamber and spin it gently by hand; it should snap click-to-click with magnetic resistance without binding.",
            "Screw the clean filter back firmly clockwise until fully seated to prevent water leakage.",
            "Plug machine back in and run a quick 2-minute Drain/Spin cycle to test."
        ],
        "required_tools": ["Flathead screwdriver", "Shallow tray or pan", "Absorbent towels", "Flashlight"],
        "safety_warnings": "ELECTRICAL HAZARD: Disconnect 230V mains plug before opening filter door. If water was hot, allow it to cool to prevent scalds.",
        "technician_notes": "Very common in Indian households where loose coins and safety pins are forgotten in pockets. Ensure filter O-ring is clean before tightening.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Automatic Washing Machine",
        "appliance_category": "Washing Machine",
        "brand": "Samsung / Whirlpool",
        "reported_problem": "Violent banging noise and heavy vibration during high-speed spin cycle.",
        "symptoms": [
            "Machine 'walks' or shifts across the floor during spin",
            "Loud thumping or banging sound as drum accelerates",
            "Cycle pauses repeatedly with unbalanced load error (Ub / UE)"
        ],
        "possible_diagnosis": "Uneven laundry distribution, unlevel machine feet, or worn-out tub suspension spring dampers.",
        "repair_steps": [
            "Pause the machine and open the door to inspect load balance; redistribute heavy items like bedsheets evenly around drum perimeter.",
            "Use a spirit level on top of the cabinet to check leveling. Adjust the threaded front leveling feet until all four corners sit firmly on the floor without rocking.",
            "Tighten the locknuts on the leveling legs against the base frame.",
            "For top-loaders older than 3 years: unplug power, lift top cover, and inspect the 4 corner suspension rods for broken springs or degraded damper grease.",
            "Replace worn suspension rods as a complete set of four if drum wobbles excessively when pushed down by hand."
        ],
        "required_tools": ["Spirit level", "Adjustable spanner / 17mm wrench", "Work gloves"],
        "safety_warnings": "Disconnect mains power before removing top lid or rear inspection panel. Drum mechanism can pinch fingers.",
        "technician_notes": "90% of violent vibration calls are caused by improper leveling or washing single heavy items (like a single heavy doormat) that cannot balance.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Direct Cool / Frost-Free Refrigerator",
        "appliance_category": "Refrigerator",
        "brand": "LG / Godrej / Whirlpool",
        "reported_problem": "Compressor is humming continuously, but refrigerator compartment is warm and not cooling.",
        "symptoms": [
            "Freezer is cold or iced up, but fresh food section is warm",
            "Compressor runs without shutting off",
            "Dense frost or ice block visible on the rear wall of the freezer interior"
        ],
        "possible_diagnosis": "Defrost system failure (defective bimetal defrost thermostat, open thermal fuse, or failed defrost heater element) choking the air evaporator coil.",
        "repair_steps": [
            "Unplug the refrigerator from the 230V mains socket.",
            "Empty the freezer section and remove rear plastic evaporator cover screws.",
            "Observe the aluminum cooling coils; if they are choked solid in ice, defrost airflow to the lower compartment is blocked.",
            "Use a hair dryer on medium heat to melt all frost from coils and clear the drain trough.",
            "Using a digital multimeter set to resistance (ohms), test the defrost heating element for continuity (typically 200 - 400 ohms). An open reading indicates a burnt heater.",
            "Test the bimetal defrost thermostat; when ice-cold, it must show 0 ohms (closed circuit).",
            "Replace defective heater or bimetal thermostat, reassemble rear panel firmly, and power on."
        ],
        "required_tools": ["Digital multimeter", "Phillips screwdriver", "Hair dryer or heat gun", "Towels"],
        "safety_warnings": "ELECTRICAL SAFETY: Disconnect power before removing electrical covers. Avoid piercing aluminum evaporator coils which contain pressurized refrigerant.",
        "technician_notes": "Do not chip ice with knives or screwdrivers. Piercing the evaporator tube ruins the cooling system and requires expensive brazing and gas recharging.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Single / Double Door Refrigerator",
        "appliance_category": "Refrigerator",
        "brand": "Samsung / Haier",
        "reported_problem": "Water pooling beneath the vegetable tray inside the fridge.",
        "symptoms": [
            "Puddle of clean water collected under the bottom crisper box",
            "Moisture and ice forming beneath bottom tray shelf",
            "External drip tray at compressor back is dry"
        ],
        "possible_diagnosis": "Defrost drain hole and hose blocked with food debris, algae, or frozen ice, forcing meltwater into the cabin.",
        "repair_steps": [
            "Unplug refrigerator power cord.",
            "Remove vegetable crisper drawers to expose the drain trough at the rear base or behind the lower internal baffle.",
            "Locate the small drain funnel hole.",
            "Mix hot water with a teaspoon of baking soda. Use a turkey baster or squeeze bottle to flush hot water directly into the drain hole.",
            "If stubbornly blocked, gently feed a flexible 2mm nylon wire or pipe cleaner down the hole to push the obstruction through.",
            "Go to the back of the refrigerator, locate the drain hose exit point above the compressor pan, and clean the duckbill valve or rubber grommet.",
            "Verify that water poured inside flows cleanly into the compressor drain pan."
        ],
        "required_tools": ["Hot water and baking soda", "Squeeze bottle or syringe", "Flexible nylon wire / pipe brush", "Towels"],
        "safety_warnings": "Always unplug before accessing the rear compressor compartment. Be cautious near sharp condenser fins.",
        "technician_notes": "The rubber duckbill grommet at the back often gets stuck shut by dust and sticky condensation. Clean and snip slightly if permanently glued.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Split Air Conditioner (1.5 Ton)",
        "appliance_category": "Air Conditioner",
        "brand": "Voltas / Daikin / Blue Star",
        "reported_problem": "AC is running and blowing air, but the air is not cool (room stays warm).",
        "symptoms": [
            "Blower fan operates inside the room, but discharge air is room temperature",
            "Airflow feels weak or restricted",
            "Outdoor unit compressor fan is running but cooling lines are not sweating"
        ],
        "possible_diagnosis": "Heavily clogged dust mesh filters blocking evaporator airflow, or dirty outdoor condenser coil reducing heat transfer.",
        "repair_steps": [
            "Switch off AC from the remote and isolate the dedicated 16A MCB / wall switch.",
            "Gently lift the front decorative fascia panel of the indoor unit until it clicks into open position.",
            "Slide out the two high-density mesh nylon dust filters.",
            "Wash the filters under gentle running tap water with a soft brush; do not use hot water or deform the mesh.",
            "Allow filters to dry completely in shade.",
            "While filters dry, inspect the aluminum evaporator fins; if dusty, use a soft bristle brush to dust vertically along the fins.",
            "Slide dry filters back into their tracks and snap the front panel shut.",
            "Restore power, select Cool mode at 24°C, and allow 5 minutes for the compressor relay delay to engage."
        ],
        "required_tools": ["Soft bristle cleaning brush", "Mild liquid detergent", "Dry microfiber cloth", "Stepladder"],
        "safety_warnings": "Turn off dedicated MCB switch before opening front fascia. Do not touch bare evaporator fins with bare fingers as thin aluminum fins can cut skin.",
        "technician_notes": "In Indian urban dusty environments, filters must be washed every 15-20 days. 60% of 'gas leak' complaints are solved simply by cleaning choked filters.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Inverter Split Air Conditioner",
        "appliance_category": "Air Conditioner",
        "brand": "Hitachi / Panasonic",
        "reported_problem": "Water dripping or spraying from the indoor unit onto the wall and floor.",
        "symptoms": [
            "Water droplets splashing from blower fan louvers",
            "Water leaking from corner of indoor unit down the painted wall",
            "Gurgling noise inside the indoor casing"
        ],
        "possible_diagnosis": "Condensate drain pipe clogged with slime/algae, disconnected drain hose, or indoor unit not installed level.",
        "repair_steps": [
            "Switch off power at the main electrical isolator.",
            "Open the front panel and remove filters to access the plastic water collection gutter beneath the evaporator coil.",
            "Pour 200ml of water into the trough to confirm if water drains outside or spills over inside.",
            "Locate the external exit of the flexible drain pipe outside the building.",
            "Use a wet/dry shop vacuum on the outside drain outlet to suction out algae and accumulated dust plug.",
            "Alternatively, use a manual air bulb or syringe to blow air gently backwards through the drain hose.",
            "Pour fresh water with a drop of disinfectant into the drain tray to flush thoroughly.",
            "Confirm continuous outward drainage before closing panel."
        ],
        "required_tools": ["Wet/dry vacuum or syringe", "Flashlight", "Measuring cup for water test", "Cloth towels"],
        "safety_warnings": "Disconnect 230V AC supply. Water leakage near electrical connectors and indoor control PCB can cause short circuits.",
        "technician_notes": "Ensure external drain hose has continuous downward slope and its tip is not submerged in a collection bucket or blocked by garden soil.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Solo / Convection Microwave Oven",
        "appliance_category": "Microwave Oven",
        "brand": "IFB / LG / Samsung",
        "reported_problem": "Turntable spins and light is on, but food remains completely cold after cooking cycle.",
        "symptoms": [
            "Microwave runs timer and makes normal hum, but zero heat is produced",
            "High voltage buzz may sound slightly louder or different",
            "Mains breaker does not trip, but food temperature does not change"
        ],
        "possible_diagnosis": "Defective high-voltage diode, blown high-voltage fuse (0.7A - 0.9A 5kV), or failed magnetron vacuum tube.",
        "repair_steps": [
            "UNPLUG THE APPLIANCE IMMEDIATELY FROM WALL OUTLET.",
            "CRITICAL WARNING: Wait at least 15 minutes and understand that microwave high-voltage capacitors hold up to 4,000 VOLTS which can be FATAL even when unplugged.",
            "Remove external metal cabinet screws.",
            "DISCHARGE THE HIGH VOLTAGE CAPACITOR: Using a 20,000V rated insulated screwdriver, short both capacitor terminals firmly to the grounded metal chassis simultaneously.",
            "Inspect the high-voltage diode connected from capacitor terminal to chassis ground. Check with a multimeter (diode test mode requires a 9V battery in series as forward voltage is ~6V).",
            "Check the small glass inline high-voltage fuse inside the plastic housing; if filament is burnt open, replace with exact rating (5kV 0.8A).",
            "Inspect magnetron terminals for burning; resistance between heater pins must be less than 1 ohm; resistance from each pin to magnetron chassis must be infinite (no short).",
            "Replace defective HV diode or fuse. Reattach metal cabinet securely before any power test."
        ],
        "required_tools": ["High-voltage insulated screwdriver (1000V+ rated)", "Digital multimeter", "Replacement 5kV HV fuse", "Safety glasses"],
        "safety_warnings": "LETHAL VOLTAGE WARNING: Microwave high-voltage capacitors store potentially lethal electrical charge after power is disconnected. Never operate with outer cover removed. If not trained in high-voltage safety, refer to a certified technician.",
        "technician_notes": "Never operate a microwave oven empty during testing. Always place a cup of water inside the chamber to absorb microwave radiation.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Countertop Microwave Oven",
        "appliance_category": "Microwave Oven",
        "brand": "Bajaj / Panasonic",
        "reported_problem": "Loud crackling noise and visible blue/yellow sparking inside the cooking chamber.",
        "symptoms": [
            "Bright flashes of light inside cavity during heating",
            "Loud snapping or electrical arcing sounds",
            "Burnt carbon spot or hole on the small rectangular cardboard/mica plate on the right wall"
        ],
        "possible_diagnosis": "Burnt or grease-contaminated mica waveguide cover plate causing microwave energy arcing.",
        "repair_steps": [
            "Unplug microwave cord from mains outlet.",
            "Open microwave door and inspect the mica waveguide cover plate located on the right interior chamber wall.",
            "Look for dark scorched carbon marks or burnt holes where food splatter accumulated.",
            "Carefully pry out the plastic retaining tabs or unscrew the screw securing the mica sheet.",
            "Clean any burnt residue or carbon deposits on the metal opening behind the sheet using isopropyl alcohol and let dry.",
            "Obtain a new food-grade universal mica sheet. Use the old burnt sheet as a stencil and cut exact dimensions using household scissors.",
            "Snap the new mica plate into position.",
            "Place a microwave-safe cup of water inside and run for 30 seconds to verify smooth, silent heating with zero sparks."
        ],
        "required_tools": ["Replacement mica waveguide sheet", "Scissors", "Isopropyl alcohol", "Lint-free cloth"],
        "safety_warnings": "Disconnect mains power. Do not operate without waveguide cover as food splatter will enter magnetron antenna and destroy the tube.",
        "technician_notes": "Advise customers to always use microwave splatter lids over food bowls. Regular wiping of the mica cover prevents carbonization.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Domestic RO+UV Water Purifier",
        "appliance_category": "Water Purifier",
        "brand": "Kent / Aquaguard / Pureit",
        "reported_problem": "Booster pump runs continuously, but pure water tank does not fill and water flow is a tiny trickle.",
        "symptoms": [
            "Purifier makes steady humming sound for hours",
            "Storage tank remains empty or fills extremely slowly",
            "TDS of product water has increased significantly"
        ],
        "possible_diagnosis": "Choked 5-micron spun PP sediment pre-filter, exhausted activated carbon block, or scaled RO membrane.",
        "repair_steps": [
            "Turn off the raw water feed valve and unplug the 230V power adapter.",
            "Open the external pre-filter housing bowl using the plastic spanner wrench.",
            "Inspect the spun polypropylene candle; if it is dark brown/muddy, replace it with a fresh 5-micron spun filter.",
            "Disconnect the water line feeding the inlet of the internal RO membrane housing and turn on feed water momentarily to check pressure.",
            "If pre-filters have strong pressure but water coming out of the RO pure water port is less than 10-15 ml per minute with pump on, the RO membrane is fouled.",
            "Depress the quick-connect collets to release membrane cap fittings, remove old membrane using pliers, and lubricate the dual O-rings of the new 75/80 GPD membrane with food-grade silicone grease before insertion.",
            "Push new membrane firmly into housing until fully seated, reseal cap tightly, and flush first 10 liters to drain before consuming."
        ],
        "required_tools": ["Pre-filter housing spanner wrench", "Long-nose pliers", "TDS meter", "Teflon thread seal tape"],
        "safety_warnings": "Disconnect 24V DC / 230V AC adapter before opening inner cabinet. Check all push-fit John Guest fittings are locked to avoid indoor flooding.",
        "technician_notes": "Always replace the flow restrictor (FR-450 / FR-550) whenever replacing an RO membrane to maintain correct cross-flow ratio.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "RO Water Purifier",
        "appliance_category": "Water Purifier",
        "brand": "Livpure / Blue Star",
        "reported_problem": "Rejection drain water flows down the pipe non-stop even when pure water tank is 100% full.",
        "symptoms": [
            "Continuous hissing water sound heard at the reject pipe 24 hours a day",
            "Huge wastage of water into sink drain line",
            "Booster pump turns off, but wastewater stream does not stop"
        ],
        "possible_diagnosis": "Defective Auto Shut-Off Valve (ASOV) diaphragm or mechanically failed 24V inlet solenoid valve (SV) stuck in open position.",
        "repair_steps": [
            "Disconnect the electrical power cord of the purifier while leaving raw water feed tap OPEN.",
            "Observe the reject drain tube: if water continues to discharge with power disconnected, the inlet Solenoid Valve (SV) is mechanically stuck open or ASOV internal diaphragm is torn.",
            "Turn off input feed tap and release pressure.",
            "Trace the inlet tube from sediment filter to the 24V DC Solenoid Valve.",
            "Unplug the quick-fit connectors, replace with a verified 24V DC 0-120 PSI RO solenoid valve, observing correct directional flow arrow.",
            "Reconnect electrical spade terminals securely with moisture insulation.",
            "Turn water supply back on and check that with power off, zero reject water flows.",
            "Plug power on; system should run normally and shut down completely when tank float switch triggers."
        ],
        "required_tools": ["Tube cutter", "Screwdriver set", "Multimeter (DC voltage)", "Teflon tape"],
        "safety_warnings": "Electrical components are situated near pressurized water tubes. Ensure all joints are leak-free to avoid water spraying onto booster pump or PCB.",
        "technician_notes": "Solenoid valves degrade quickly in regions with high silt or iron content. Installing a fine 5-micron pre-sediment filter prolongs SV lifespan.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "High Speed Ceiling Fan",
        "appliance_category": "Electric Fan",
        "brand": "Crompton / Orient / Havells",
        "reported_problem": "Ceiling fan hums and spins very slowly, or requires a manual push with a stick to start spinning.",
        "symptoms": [
            "Fan blades barely rotate even at regulator speed 5",
            "Motor casing gets very warm and emits a faint electrical hum",
            "Spinning blades manually clockwise allows fan to slowly pick up partial speed"
        ],
        "possible_diagnosis": "Depleted or open-circuit motor run capacitor (typically 2.25 µF or 2.5 µF 440V AC).",
        "repair_steps": [
            "Turn off the fan switch on the wall board AND switch off the room lighting sub-circuit MCB at the distribution board.",
            "Use a sturdy ladder to reach the fan top canopy. Slide the top decorative plastic cup upwards by loosening its set screw.",
            "Locate the cylindrical plastic capacitor mounted in the metal clip beside the terminal connector block.",
            "Take a clear smartphone photo of the wire connections (usually red, yellow, and black wires) before disconnecting anything.",
            "Disconnect the two capacitor leads from the terminal block.",
            "Discharge the old capacitor by briefly touching its two wire tips together.",
            "Using a multimeter with capacitance measurement mode, check value; if reading is below 1.8 µF on a 2.5 µF capacitor, it is degraded.",
            "Install a new 2.5 µF 440V AC metallized polypropylene capacitor, connect wires exactly as in reference photo, tighten terminal screws firmly, and lower canopy.",
            "Restore power and test at speed 1 through 5."
        ],
        "required_tools": ["2.5 µF 440V AC capacitor", "Small flathead screwdriver", "Multimeter with capacitance meter", "Step ladder"],
        "safety_warnings": "CRITICAL ELECTRICAL HAZARD: Ensure circuit breaker is switched OFF before working at ceiling height. Ensure downrod safety lock pin and cotter pin are securely in place.",
        "technician_notes": "Never replace a 2.5 µF capacitor with an oversized 3.15 µF or 4 µF capacitor to get 'extra speed'. It causes excessive current draw and burns out auxiliary starting windings.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Ceiling / Pedestal Fan",
        "appliance_category": "Electric Fan",
        "brand": "Usha / Atomberg",
        "reported_problem": "Fan wobbles violently, creaks loudly, and shakes the ceiling hook at high speed.",
        "symptoms": [
            "Severe side-to-side oscillation of fan body and downrod",
            "Rhythmic squeaking or grinding friction noise from motor top",
            "Speed appears uneven and fan downrod vibrates"
        ],
        "possible_diagnosis": "Bent blade shank, mismatched blade weights, loose blade mount screws, or worn motor 6201/6202 ball bearings.",
        "repair_steps": [
            "Switch off wall power and MCB before touching the fan.",
            "Check that all 6 screws holding the three blades to the motor rotor hub are tightened down firmly.",
            "Measure blade tip height: hold a yardstick or tape measure vertically from ceiling to tip of blade 1, then rotate fan by hand and measure blade 2 and 3 at the same point. All 3 must be within 3mm of each other.",
            "If one blade is bent upwards or downwards, gently grasp the blade bracket and bend it slightly to align with the others.",
            "Inspect the downrod top shackle bolt and ensure the cotter pin is present and secure.",
            "Spin the motor by hand while listening closely: if there is a rough sandpaper or grinding sound, ball bearings (6201Z / 6202Z) have lost grease and require replacement.",
            "Tighten all blade screws, restore power, and check balance."
        ],
        "required_tools": ["Tape measure / ruler", "Phillips and flathead screwdrivers", "Step ladder", "Balancing clip kit"],
        "safety_warnings": "Do not attempt to touch or brake spinning fan blades. Ensure ceiling hook and downrod split cotter pin are locked securely.",
        "technician_notes": "Even a 2-gram weight discrepancy or 5mm bend in one blade causes centrifugal imbalance and violent wobbling at 380 RPM.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Top Load Washing Machine",
        "appliance_category": "Washing Machine",
        "brand": "Godrej / IFB",
        "reported_problem": "Water enters continuously into washing machine drum even when appliance is powered OFF.",
        "symptoms": [
            "Drum slowly floods with water overnight while unplugged",
            "Water inlet nozzle does not shut off when desired water level is reached",
            "Water overflows through emergency drain tube"
        ],
        "possible_diagnosis": "Inlet water solenoid valve stuck open mechanically due to rust, pipe grit, or calcification.",
        "repair_steps": [
            "Immediately shut off the external water supply tap connected to the washing machine hose.",
            "Unplug electrical power plug.",
            "Unscrew the inlet hose connection from the back top console of the washing machine.",
            "Use needle-nose pliers to remove the small plastic mesh filter screen from the valve inlet port and clean off hard-water mineral scale.",
            "Remove top rear console screws to access the 220V dual solenoid valve assembly.",
            "Use a multimeter to measure coil resistance across valve terminals (typically 3.5k - 4.5k ohms).",
            "If coil is electrically good but water still seeps through with no power applied, the internal rubber diaphragm or stainless steel plunger spring has failed.",
            "Replace the inlet solenoid valve with compatible original specification unit, tighten clamp bands, reassemble console, and turn tap back on."
        ],
        "required_tools": ["Needle-nose pliers", "Phillips screwdriver", "Multimeter", "Towels"],
        "safety_warnings": "Unplug 230V mains cord before opening electrical top console. Test for water leaks before leaving appliance unattended.",
        "technician_notes": "Hard water in borewell connections builds calcium deposits inside valve seats. Recommend an inline anti-scale sediment filter before the washing machine tap.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    },
    {
        "appliance_name": "Frost-Free Refrigerator",
        "appliance_category": "Refrigerator",
        "brand": "LG / Samsung / Whirlpool",
        "reported_problem": "Loud clicking sound from the back bottom every 2 to 3 minutes, compressor attempts to start but shuts down.",
        "symptoms": [
            "Distinct metallic click heard every few minutes near bottom rear",
            "Compressor housing feels hot to the touch but does not stay running",
            "Interior light illuminates but cooling ceases completely"
        ],
        "possible_diagnosis": "Burnt PTC start relay, degraded compressor run/start capacitor, or tripped Klixon thermal overload protector (OLP).",
        "repair_steps": [
            "Unplug the refrigerator power cord from the wall socket.",
            "Pull refrigerator out from the wall to access the compressor compartment at the bottom rear.",
            "Locate the plastic electrical junction box mounted on the side of the black compressor canister.",
            "Unclip the retaining spring wire and pry off the plastic terminal cover.",
            "Gently pull the PTC relay and Overload Protector off the three compressor pins.",
            "Shake the PTC relay next to your ear: if it rattles like broken porcelain or loose sand inside, the internal ceramic disc has shattered and burned out.",
            "Use a multimeter to measure resistance across the two female terminals of the PTC relay: a healthy relay reads between 4 and 15 ohms at room temperature.",
            "Measure resistance between compressor pins (Common, Start, Run); none of the three pins should show continuity to the bare copper/metal compressor ground.",
            "Press a new matching universal 1-pin or 2-pin PTC starter relay and thermal overload protector onto compressor pins, secure cover, plug into wall, and confirm compressor kicks on smoothly."
        ],
        "required_tools": ["Replacement PTC starter relay & OLP", "Flat screwdriver", "Digital multimeter", "Work gloves"],
        "safety_warnings": "ELECTRICAL SAFETY: Disconnect mains power before touching compressor terminal pins. The compressor canister can be extremely hot if it has been cycling repeatedly on overload.",
        "technician_notes": "Voltage fluctuations in mains grid frequently crack PTC starter pellets. Always recommend a dedicated refrigerator voltage stabilizer in areas with erratic voltage.",
        "language": "en-IN",
        "contributor_name": "FixVox Demonstration Dataset (Sample Record)",
        "record_source": "sample"
    }
]


def seed_database():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Check if sample records already exist to ensure idempotency
    cursor.execute("SELECT COUNT(*) FROM repairs WHERE record_source = 'sample'")
    count = cursor.fetchone()[0]

    if count == 0:
        now_iso = datetime.now(timezone.utc).isoformat()
        for record in SAMPLE_REPAIRS:
            cursor.execute("""
                INSERT INTO repairs (
                    appliance_name, appliance_category, brand, reported_problem,
                    symptoms, possible_diagnosis, repair_steps, required_tools,
                    safety_warnings, technician_notes, language, contributor_name,
                    record_source, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                record["appliance_name"],
                record["appliance_category"],
                record.get("brand"),
                record["reported_problem"],
                json.dumps(record["symptoms"]),
                record["possible_diagnosis"],
                json.dumps(record["repair_steps"]),
                json.dumps(record["required_tools"]),
                record["safety_warnings"],
                record.get("technician_notes"),
                record.get("language", "en-IN"),
                record.get("contributor_name", "FixVox Demonstration Dataset (Sample Record)"),
                record.get("record_source", "sample"),
                now_iso
            ))
        conn.commit()
    conn.close()
