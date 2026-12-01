import { IMAGES } from "./manifest";

export const CHAPTERS = [
  { title: "THE HIJACKING", audio: "audio/voice1.mp3", srt: "srt/voice1.srt" },
  { title: "THE WRONG NAME", audio: "audio/voice2.mp3", srt: "srt/voice2.srt" },
  { title: "THE MONEY", audio: "audio/voice3.mp3", srt: "srt/voice3.srt" },
  { title: "THE EVIDENCE", audio: "audio/voice4.mp3", srt: "srt/voice4.srt" },
];

export const resolveImage = (key: string) => {
  const hit = IMAGES.find((s) => s === key) ?? IMAGES.find((s) => s.startsWith(key));
  if (!hit) throw new Error(`No image matches "${key}"`);
  return `images/${hit}.jpg`;
};

// [seconds into the voice file, image key]. Each shot lasts until the next one.
export const SHOTS: [number, string][][] = [
  [ // ───────── VOICE 1
    [0, "empty_airport_gate_at_night"], [3.12, "jet_parked_at_airport_terminal"],
    [5.12, "man_standing_at_jet_stairway"], [7.7, "flight_attendant_slipping_note_i"],
    [8.72, "flight_attendant_walking_cabin_a"], [10.96, "man_walking_down_airliner_aisle"],
    [13.76, "blank_paper_on_dark_desk"], [16.32, "man_falling_from_jet"],
    [19.96, "men_carrying_bags_in_vault"], [23.2, "agent_photographing_stacks_of_cash"],
    [26.3, "empty_bank_teller_window"], [29.4, "empty_cash_register_in_light"],
    [32.14, "foggy_crossroads_at_night"], [33.82, "evidence_items_on_table"],
    [36.62, "hands_passing_cardboard_box_acro"], [41.42, "spotlight_illuminating_archive_box"],
    [46.78, "jet_flying_over_city_lights"], [52.22, "passengers_seated_inside_airline"],
    [57.86, "cork_board_with_silhouette_portrait"], [61.06, "man_sliding_cash_across_counter"],
    [62.26, "black_clip_on_tie_lying"], [65.14, "man_resting_beside_cup"],
    [67.62, "hijacker_passing_note_to_woman"], [69.3, "objects_on_desk_under_lamp"],
    [71.78, "parachute_on_steel_table"], [73.9, "twenty_dollar_bills_under_magnifier"],
    [76.66, "pilots_flying_jet_in_rain"], [80.82, "passengers_descending_airstairs"],
    [84.13, "agents_on_wet_airport_tarmac"], [86.85, "agent_working_at_desk"],
    [89.41, "printing_presses_running_at_night"], [94.69, "evidence_items_on_table"],
    [97.17, "jet_accelerating_down_wet_runway"], [101.5, "plane_flying_over_dark_forest"],
    [105.73, "looking_down_jet_stairwell"], [108.21, "illuminated_door_in_corridor"],
    [111.13, "case_folder_on_office_desk"], [119.61, "redacted_pages_on_desk"],
  ],
  [ // ───────── VOICE 2
    [0, "cork_board_with_linked_cards"], [4.64, "typewriter_on_newsroom_desk"],
    [9.68, "man_walking_down_foggy_road"], [12.56, "amber_folder_and_red_seal"],
    [16.96, "lamps_illuminating_empty_frames"], [21.52, "evidence_room_under_single_lamp"],
    [24.8, "vintage_jet_parked_in_rain"], [28.99, "pilots_flying_jet_in_rain"],
    [31.15, "man_falling_from_jet"], [35.31, "plane_flying_over_dark_forest"],
    [37.87, "man_standing_near_foggy_forest"], [41.47, "search_helicopter_over_pine_forest"],
    [44.0, "orange_flags_in_misty_forest"], [47.15, "footprints_in_forest_clearing"],
    [49.2, "empty_dip_in_forest_leaves"], [51.47, "cigarette_smoke_near_manila_folder"],
    [53.94, "clip_on_tie_in_evidence_box"], [57.62, "black_clip_on_tie_lying"],
    [60.02, "cardboard_evidence_box_on_shelf"], [62.74, "twenty_dollar_bills_under_magnifier"],
    [64.98, "shovel_in_sand_at_night"],
  ],
  [ // ───────── VOICE 3
    [0, "columbia_river_bank_at_dawn"], [2.0, "family_setting_up_campsite_together"],
    [4.88, "child_raking_river_sand"], [8.96, "shovel_in_sand_at_night"],
    [11.2, "rotted_money_in_damp_sand"], [15.84, "examining_bill_fragment_with_twe"],
    [21.52, "old_bills_in_evidence_bag"], [24.08, "river_winding_through_forest"],
    [29.75, "fork_in_dirt_road"], [32.23, "drifting_log_in_dark_river"],
    [34.79, "empty_dip_in_forest_leaves"], [36.87, "shape_under_tree_in_forest"],
    [39.91, "hand_closing_manila_folder"], [42.39, "agent_photographing_stacks_of_cash"],
    [45.67, "man_sliding_cash_across_counter"], [48.31, "empty_cash_register_in_light"],
    [53.61, "lamps_illuminating_empty_frames"], [54.89, "man_standing_in_forest_mud"],
    [59.85, "man_falling_from_jet"], [63.5, "technician_inspecting_parachute"],
    [66.49, "man_standing_near_foggy_forest"], [71.21, "search_helicopter_over_pine_forest"],
    [73.45, "figure_carrying_folder_in_hallway"], [79.99, "clip_on_tie_in_evidence_box"],
    [83.08, "gloved_hand_holding_cotton_swab"],
  ],
  [ // ───────── VOICE 4
    [0, "black_clip_on_tie_lying"], [3.04, "laptop_and_notebook_on_desk"],
    [7.52, "metallic_shards_on_fabric_weave"], [10.72, "silver_shards_on_black_background"],
    [14.8, "tweezers_holding_metallic_particle"], [19.92, "workers_welding_in_aerospace"],
    [23.92, "objects_on_desk_under_lamp"], [26.75, "man_standing_at_jet_stairway"],
    [32.83, "man_standing_in_factory_doorway"], [34.43, "blank_paper_on_dark_desk"],
    [38.51, "evidence_table_objects_on_display"], [40.67, "metallic_shards_on_fabric_weave"],
    [47.23, "parachute_on_steel_table"], [49.55, "hands_passing_cardboard_box_acro"],
    [54.09, "technician_inspecting_parachute"], [57.05, "figure_carrying_folder_in_hallway"],
    [61.61, "illuminated_door_in_corridor"], [64.81, "lamps_illuminating_empty_frames"],
    [66.73, "hand_closing_manila_folder"], [68.49, "letter_on_dining_table"],
    [71.85, "gloved_hand_holding_cotton_swab"], [76.49, "cork_board_with_silhouette_portrait"],
    [79.54, "case_folder_on_office_desk"], [81.86, "cork_board_with_linked_cards"],
    [84.18, "redacted_pages_on_desk"], [86.1, "broken_wax_seal_on_folder"],
    [90.74, "evidence_room_under_single_lamp"], [92.42, "agent_photographing_stacks_of_cash"],
    [98.18, "rotted_money_in_damp_sand"], [101.06, "workers_welding_in_aerospace"],
    [107.75, "fork_in_dirt_road"], [109.59, "man_walking_down_foggy_road"],
    [116.39, "shape_under_tree_in_forest"], [119.26, "drifting_log_in_dark_river"],
    [121.75, "foggy_crossroads_at_night"], [125.35, "spotlight_illuminating_archive_box"],
    [128.15, "clip_on_tie_in_evidence_box"], [133.15, "man_standing_in_forest_mud"],
    [134.43, "man_falling_from_jet"], [138.43, "laptop_and_notebook_on_desk"],
    [140.67, "amber_folder_and_red_seal"],
  ],
];

export type Callout =
  | { kind: "date"; at: number; dur: number; text: string; sub?: string }
  | { kind: "stamp"; at: number; dur: number; title: string; sub?: string }
  | { kind: "stat"; at: number; dur: number; prefix?: string; value: number; suffix?: string; label: string }
  | { kind: "big"; at: number; dur: number; lines: string[]; delays?: number[] }
  | { kind: "tag"; at: number; dur: number; text: string; sub?: string }
  | { kind: "swap"; at: number; dur: number; from: string; to: string }
  | { kind: "choice"; at: number; dur: number; head?: string; a: string; b: string; aAt: number; bAt: number }
  | { kind: "cta"; at: number; dur: number };

export const CALLOUTS: Callout[][] = [
  [
    { kind: "date", at: 0.24, dur: 4.6, text: "NOVEMBER 24, 1971", sub: "THE NIGHT BEFORE Thanks giving" },
    { kind: "stat", at: 19.8, dur: 3.8, prefix: "$", value: 200000, label: "IN CASH" },
    { kind: "stat", at: 26.3, dur: 3.6, value: 50, suffix: "+", label: "YEARS · ALMOST NONE OF IT FOUND" },
    { kind: "big", at: 33.9, dur: 2.9, lines: ["3 PIECES", "OF EVIDENCE"] },
    { kind: "tag", at: 46.8, dur: 5.2, text: "FLIGHT 305", sub: "PORTLAND → SEATTLE · ABOUT 30 MIN" },
    { kind: "tag", at: 57.9, dur: 3.4, text: "TICKET NAME: DAN COOPER", sub: "PAID IN CASH" },
    { kind: "big", at: 71.9, dur: 4.4, lines: ["4 PARACHUTES", "$200,000 IN $20s"] },
    { kind: "stamp", at: 90.2, dur: 4.6, title: "SERIAL NUMBERS", sub: "RECORDED BY THE FBI · REMEMBER THIS" },
    { kind: "swap", at: 117.6, dur: 4.4, from: "D.B. COOPER", to: "DAN COOPER" },
  ],
  [
    { kind: "tag", at: 0.3, dur: 3.8, text: "HIS REAL ALIAS", sub: "DAN COOPER — NOT D.B." },
    { kind: "tag", at: 4.7, dur: 5.0, text: "NEWSPAPER MIX-UP", sub: "A DIFFERENT MAN NAMED D.B. COOPER" },
    { kind: "big", at: 17.0, dur: 4.4, lines: ["50+ YEARS", "BUILT ON A MISTAKE"] },
    { kind: "big", at: 26.8, dur: 4.2, lines: ["NIGHT.", "RAIN.", "FREEZING AIR."], delays: [0, 0.95, 2.2] },
    { kind: "big", at: 47.2, dur: 3.7, lines: ["NO BODY.", "NO PARACHUTE.", "NO TRACE."], delays: [0, 1.2, 2.3] },
    { kind: "stamp", at: 57.7, dur: 3.2, title: "EVIDENCE #1", sub: "THE CLIP-ON TIE" },
    { kind: "tag", at: 65.0, dur: 4.6, text: "NINE YEARS LATER", sub: "A BOY · A CAMPFIRE · A RIVERBANK" },
  ],
  [
    { kind: "date", at: 0.16, dur: 4.4, text: "FEBRUARY 1980", sub: "COLUMBIA RIVER, WASHINGTON" },
    { kind: "tag", at: 4.9, dur: 4.0, text: "BRIAN INGRAM · AGE 8", sub: "RAKING SAND FOR A CAMPFIRE" },
    { kind: "stat", at: 15.8, dur: 5.0, prefix: "~$", value: 6000, label: "ROTTED $20s · SERIAL NUMBERS MATCHED" },
    { kind: "stamp", at: 21.6, dur: 2.5, title: "REAL EVIDENCE", sub: "RANSOM MONEY CONFIRMED" },
    { kind: "tag", at: 24.1, dur: 5.1, text: "ONLY RANSOM EVER FOUND", sub: "AND IT RAISED MORE QUESTIONS" },
    { kind: "choice", at: 32.2, dur: 6.7, head: "TWO THEORIES", a: "THE RIVER CARRIED IT", b: "SOMEONE BURIED IT", aAt: 0, bAt: 2.6 },
    { kind: "big", at: 53.6, dur: 1.3, lines: ["NOT ONE."] },
    { kind: "tag", at: 73.5, dur: 5.6, text: "2016 · FBI STOPS ACTIVE WORK", sub: "AFTER 45 YEARS" },
    { kind: "tag", at: 83.1, dur: 5.5, text: "THE TIE", sub: "STILL IN AN EVIDENCE BOX" },
  ],
  [
    { kind: "stamp", at: 0.2, dur: 2.8, title: "EVIDENCE #2", sub: "THE TIE" },
    { kind: "tag", at: 3.1, dur: 4.0, text: "INDEPENDENT RESEARCHERS", sub: "POWERFUL MICROSCOPES" },
    { kind: "big", at: 14.8, dur: 2.0, lines: ["TITANIUM"] },
    { kind: "tag", at: 19.9, dur: 3.6, text: "1971 · TITANIUM WAS RARE", sub: "AEROSPACE · MANUFACTURING" },
    { kind: "big", at: 34.4, dur: 3.8, lines: ["NOT PROOF.", "NEVER CONFIRMED BY THE FBI."], delays: [0, 0.9] },
    { kind: "stat", at: 40.7, dur: 6.0, value: 2, label: "PURE TITANIUM SHARDS · ELECTRON MICROSCOPE" },
    { kind: "stamp", at: 47.25, dur: 2.8, title: "EVIDENCE #3", sub: "THE PARACHUTE" },
    { kind: "tag", at: 57.1, dur: 4.0, text: "DECEMBER 2025", sub: "QUIETLY RETURNED TO THE FAMILY" },
    { kind: "big", at: 61.6, dur: 4.8, lines: ["NO EXPLANATION.", "NO STATEMENT.", "JUST SILENCE."], delays: [0, 1.2, 3.2] },
    { kind: "tag", at: 68.5, dur: 6.0, text: "LAWSUIT VS. THE FBI", sub: "TEST THE TIE FOR DNA" },
    { kind: "tag", at: 79.6, dur: 4.2, text: "NEW FBI FILES", sub: "MORE SUSPECTS · MORE NAMES" },
    { kind: "big", at: 84.2, dur: 1.9, lines: ["BLACKED OUT."] },
    { kind: "stat", at: 86.2, dur: 4.2, value: 50, suffix: "+", label: "YEARS LATER · STILL NOT CLOSED" },
    { kind: "big", at: 92.5, dur: 5.4, lines: ["EVERY SERIAL RECORDED.", "ALMOST NONE FOUND."], delays: [0, 1.9] },
    { kind: "big", at: 98.2, dur: 2.6, lines: ["ONE BUNDLE.", "ONE RIVERBANK."], delays: [0, 1.0] },
    { kind: "choice", at: 107.8, dur: 13.6, head: "TWO STORIES", a: "A SKILLED MAN WALKED AWAY", b: "A MAN DIED ALONE · THE RIVER TOOK THE MONEY", aAt: 1.8, bAt: 8.7 },
    { kind: "stamp", at: 128.2, dur: 4.7, title: "STILL SEALED", sub: "THE TIE · FBI EVIDENCE ROOM" },
    { kind: "choice", at: 133.2, dur: 5.1, head: "WHAT DO YOU THINK?", a: "HE SURVIVED THE JUMP", b: "THE FOREST KEPT HIM", aAt: 1.3, bAt: 3.2 },
    { kind: "cta", at: 140.7, dur: 10.9 },
  ],
];