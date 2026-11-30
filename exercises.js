const EXERCISES=[
  {
    "name": "Barbell bench press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Flat dumbbell press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Machine chest press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Push-up",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Cable fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Incline dumbbell press",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "chest"
    ]
  },
  {
    "name": "Incline barbell press",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "chest"
    ]
  },
  {
    "name": "Incline machine press",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "chest"
    ]
  },
  {
    "name": "Low-to-high cable fly",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "chest"
    ]
  },
  {
    "name": "Lat pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "midtrap"
    ]
  },
  {
    "name": "Pull-up",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "midtrap"
    ]
  },
  {
    "name": "Chin-up",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "midtrap"
    ]
  },
  {
    "name": "Neutral grip pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "midtrap"
    ]
  },
  {
    "name": "Straight arm pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "tricepslong",
      "chest"
    ]
  },
  {
    "name": "Seated cable row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps"
    ]
  },
  {
    "name": "Chest-supported row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps"
    ]
  },
  {
    "name": "Barbell row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps"
    ]
  },
  {
    "name": "One-arm dumbbell row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps"
    ]
  },
  {
    "name": "Machine row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps"
    ]
  },
  {
    "name": "Dumbbell shoulder press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Barbell overhead press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Machine shoulder press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Cable lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Dumbbell lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Machine lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Reverse pec deck",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Cable reverse fly",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Dumbbell reverse fly",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Face pull",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Barbell curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Dumbbell curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Preacher curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Cable curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Incline dumbbell curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Hammer curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Reverse curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Triceps pushdown",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Close grip bench press",
    "group": "Arms",
    "primary": [
      "triceps",
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Cable kickback",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Overhead cable extension",
    "group": "Arms",
    "primary": [
      "tricepslong",
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Overhead dumbbell extension",
    "group": "Arms",
    "primary": [
      "tricepslong",
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Lying triceps extension",
    "group": "Arms",
    "primary": [
      "tricepslong",
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Barbell squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Hack squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors"
    ]
  },
  {
    "name": "Leg press",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors"
    ]
  },
  {
    "name": "Goblet squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Split squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors",
      "glutemed"
    ]
  },
  {
    "name": "Step-up",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors",
      "glutemed"
    ]
  },
  {
    "name": "Leg extension",
    "group": "Legs",
    "primary": [
      "quads"
    ],
    "secondary": []
  },
  {
    "name": "Romanian deadlift",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Dumbbell Romanian deadlift",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Good morning",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Seated leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Lying leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Standing leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Hip thrust",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "adductors"
    ]
  },
  {
    "name": "Glute bridge",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "adductors"
    ]
  },
  {
    "name": "Hip abduction",
    "group": "Legs",
    "primary": [
      "glutemed"
    ],
    "secondary": []
  },
  {
    "name": "Side lying hip abduction",
    "group": "Legs",
    "primary": [
      "glutemed"
    ],
    "secondary": []
  },
  {
    "name": "Hip adduction",
    "group": "Legs",
    "primary": [
      "adductors"
    ],
    "secondary": []
  },
  {
    "name": "Standing calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Leg press calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Seated calf raise",
    "group": "Legs",
    "primary": [
      "soleus"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Cable crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Reverse crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Side plank",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Cable woodchop",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Back extension",
    "group": "Back",
    "primary": [
      "erectors"
    ],
    "secondary": [
      "glutes",
      "hamstrings"
    ]
  },
  {
    "name": "Dumbbell shrug",
    "group": "Back",
    "primary": [
      "uppertrap"
    ],
    "secondary": []
  },
  {
    "name": "Barbell shrug",
    "group": "Back",
    "primary": [
      "uppertrap"
    ],
    "secondary": []
  },
  {
    "name": "Decline barbell press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Decline dumbbell press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Smith machine bench press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Dumbbell floor press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Barbell floor press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Standing cable chest press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Single-arm cable chest press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Resistance band chest press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Incline push-up",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Wide-grip push-up",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Chest dip",
    "group": "Chest",
    "primary": [
      "chest",
      "triceps"
    ],
    "secondary": [
      "upperchest",
      "frontd"
    ]
  },
  {
    "name": "Neutral-grip dumbbell press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Smith machine incline press",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "chest"
    ]
  },
  {
    "name": "Incline cable press",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "chest"
    ]
  },
  {
    "name": "Feet-elevated push-up",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "triceps",
      "chest"
    ]
  },
  {
    "name": "Pec deck fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Dumbbell fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Standing cable crossover",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Resistance band fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Single-arm cable fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Incline dumbbell fly",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "frontd",
      "chest"
    ]
  },
  {
    "name": "High-to-low cable fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Assisted pull-up",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Assisted chin-up",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Wide-grip lat pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Underhand lat pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Single-arm lat pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Kneeling cable pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Resistance band pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Neutral-grip pull-up",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Machine pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis",
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Dumbbell pullover",
    "group": "Back",
    "primary": [
      "lats",
      "chest"
    ],
    "secondary": [
      "tricepslong"
    ]
  },
  {
    "name": "Machine pullover",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "tricepslong",
      "chest"
    ]
  },
  {
    "name": "Resistance band straight-arm pulldown",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "tricepslong",
      "chest"
    ]
  },
  {
    "name": "T-bar row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Landmine row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Seal row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Inverted row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Smith machine row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Single-arm cable row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Single-arm machine row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Resistance band row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Underhand barbell row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Neutral-grip cable row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Wide-grip cable row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Incline bench dumbbell row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Prone dumbbell row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Wide-elbow chest-supported row",
    "group": "Back",
    "primary": [
      "midtrap",
      "rhomboids",
      "reard"
    ],
    "secondary": [
      "lats",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Wide-elbow cable row",
    "group": "Back",
    "primary": [
      "midtrap",
      "rhomboids",
      "reard"
    ],
    "secondary": [
      "lats",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "High machine row",
    "group": "Back",
    "primary": [
      "midtrap",
      "rhomboids",
      "reard"
    ],
    "secondary": [
      "lats",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Cable shrug",
    "group": "Back",
    "primary": [
      "uppertrap"
    ],
    "secondary": []
  },
  {
    "name": "Machine shrug",
    "group": "Back",
    "primary": [
      "uppertrap"
    ],
    "secondary": []
  },
  {
    "name": "Smith machine shrug",
    "group": "Back",
    "primary": [
      "uppertrap"
    ],
    "secondary": []
  },
  {
    "name": "Resistance band shrug",
    "group": "Back",
    "primary": [
      "uppertrap"
    ],
    "secondary": []
  },
  {
    "name": "Machine back extension",
    "group": "Back",
    "primary": [
      "erectors"
    ],
    "secondary": [
      "glutes",
      "hamstrings"
    ]
  },
  {
    "name": "Seated trunk extension",
    "group": "Back",
    "primary": [
      "erectors"
    ],
    "secondary": []
  },
  {
    "name": "Seated barbell shoulder press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Seated dumbbell shoulder press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Arnold press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Smith machine shoulder press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Neutral-grip dumbbell shoulder press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Resistance band overhead press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Single-arm dumbbell shoulder press",
    "group": "Shoulders",
    "primary": [
      "frontd",
      "sided"
    ],
    "secondary": [
      "triceps",
      "uppertrap"
    ]
  },
  {
    "name": "Landmine press",
    "group": "Shoulders",
    "primary": [
      "frontd"
    ],
    "secondary": [
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Single-arm landmine press",
    "group": "Shoulders",
    "primary": [
      "frontd"
    ],
    "secondary": [
      "triceps",
      "upperchest"
    ]
  },
  {
    "name": "Dumbbell front raise",
    "group": "Shoulders",
    "primary": [
      "frontd"
    ],
    "secondary": [
      "upperchest",
      "uppertrap"
    ]
  },
  {
    "name": "Cable front raise",
    "group": "Shoulders",
    "primary": [
      "frontd"
    ],
    "secondary": [
      "upperchest",
      "uppertrap"
    ]
  },
  {
    "name": "Plate front raise",
    "group": "Shoulders",
    "primary": [
      "frontd"
    ],
    "secondary": [
      "upperchest",
      "uppertrap"
    ]
  },
  {
    "name": "Resistance band front raise",
    "group": "Shoulders",
    "primary": [
      "frontd"
    ],
    "secondary": [
      "upperchest",
      "uppertrap"
    ]
  },
  {
    "name": "Single-arm cable lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Seated dumbbell lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Leaning cable lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Resistance band lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Side-lying dumbbell lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap"
    ]
  },
  {
    "name": "Seated bent-over reverse fly",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Chest-supported reverse fly",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Single-arm cable reverse fly",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Resistance band reverse fly",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Rear delt machine row",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Resistance band face pull",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids"
    ]
  },
  {
    "name": "Cable upright row",
    "group": "Shoulders",
    "primary": [
      "sided",
      "uppertrap"
    ],
    "secondary": [
      "frontd",
      "biceps"
    ]
  },
  {
    "name": "Dumbbell upright row",
    "group": "Shoulders",
    "primary": [
      "sided",
      "uppertrap"
    ],
    "secondary": [
      "frontd",
      "biceps"
    ]
  },
  {
    "name": "EZ-bar curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Alternating dumbbell curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Seated dumbbell curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Concentration curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Spider curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Machine preacher curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Cable preacher curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Single-arm cable curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Behind-body cable curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "High cable curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Resistance band curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Supine cable curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Dumbbell preacher curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Zottman curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis",
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Cross-body hammer curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Rope hammer curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Seated hammer curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Cable reverse curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "EZ-bar reverse curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Resistance band hammer curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Rope triceps pushdown",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Straight-bar pushdown",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Single-arm pushdown",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Reverse-grip pushdown",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Resistance band pushdown",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Dumbbell kickback",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Machine triceps extension",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Cross-body cable triceps extension",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": []
  },
  {
    "name": "Single-arm overhead cable extension",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "Seated overhead dumbbell extension",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "EZ-bar skull crusher",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "Dumbbell skull crusher",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "Overhead resistance band extension",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "Incline lying triceps extension",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "Close-grip push-up",
    "group": "Arms",
    "primary": [
      "triceps",
      "chest"
    ],
    "secondary": [
      "frontd"
    ]
  },
  {
    "name": "Diamond push-up",
    "group": "Arms",
    "primary": [
      "triceps",
      "chest"
    ],
    "secondary": [
      "frontd"
    ]
  },
  {
    "name": "Assisted triceps dip",
    "group": "Arms",
    "primary": [
      "triceps",
      "chest"
    ],
    "secondary": [
      "frontd"
    ]
  },
  {
    "name": "Machine dip",
    "group": "Arms",
    "primary": [
      "triceps",
      "chest"
    ],
    "secondary": [
      "frontd"
    ]
  },
  {
    "name": "Dumbbell wrist curl",
    "group": "Arms",
    "primary": [
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Barbell wrist curl",
    "group": "Arms",
    "primary": [
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Barbell wrist extension",
    "group": "Arms",
    "primary": [
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Cable wrist curl",
    "group": "Arms",
    "primary": [
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Cable wrist extension",
    "group": "Arms",
    "primary": [
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Dumbbell wrist extension",
    "group": "Arms",
    "primary": [
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Wrist roller",
    "group": "Arms",
    "primary": [
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Front squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Dumbbell squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Smith machine squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Safety bar squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Box squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Bodyweight squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Resistance band squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ]
  },
  {
    "name": "Belt squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors"
    ]
  },
  {
    "name": "Pendulum squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors"
    ]
  },
  {
    "name": "Horizontal leg press",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors"
    ]
  },
  {
    "name": "Single-leg leg press",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors"
    ]
  },
  {
    "name": "Smith machine split squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Reverse lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Forward lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Walking lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Dumbbell split squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Bulgarian split squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Lateral lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes",
      "adductors"
    ],
    "secondary": [
      "glutemed"
    ]
  },
  {
    "name": "Bodyweight step-up",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Dumbbell step-up",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Supported single-leg squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "glutemed"
    ]
  },
  {
    "name": "Single-leg extension",
    "group": "Legs",
    "primary": [
      "quads"
    ],
    "secondary": []
  },
  {
    "name": "Resistance band knee extension",
    "group": "Legs",
    "primary": [
      "quads"
    ],
    "secondary": []
  },
  {
    "name": "Seated ankle-weight knee extension",
    "group": "Legs",
    "primary": [
      "quads"
    ],
    "secondary": []
  },
  {
    "name": "Single-leg Romanian deadlift",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Cable pull-through",
    "group": "Legs",
    "primary": [
      "glutes",
      "hamstrings"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Resistance band Romanian deadlift",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Dumbbell good morning",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Staggered-stance Romanian deadlift",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Conventional deadlift",
    "group": "Legs",
    "primary": [
      "glutes",
      "quads"
    ],
    "secondary": [
      "hamstrings",
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Trap bar deadlift",
    "group": "Legs",
    "primary": [
      "glutes",
      "quads"
    ],
    "secondary": [
      "hamstrings",
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Sumo deadlift",
    "group": "Legs",
    "primary": [
      "glutes",
      "quads",
      "adductors"
    ],
    "secondary": [
      "hamstrings",
      "erectors"
    ]
  },
  {
    "name": "Single-leg seated leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Single-leg lying leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Resistance band leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Stability ball leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Slider leg curl",
    "group": "Legs",
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Machine hip thrust",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "adductors"
    ]
  },
  {
    "name": "Smith machine hip thrust",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "adductors"
    ]
  },
  {
    "name": "Dumbbell hip thrust",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "adductors"
    ]
  },
  {
    "name": "Single-leg glute bridge",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "glutemed"
    ]
  },
  {
    "name": "Banded glute bridge",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "adductors"
    ]
  },
  {
    "name": "Cable hip extension",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings"
    ]
  },
  {
    "name": "Quadruped hip extension",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings"
    ]
  },
  {
    "name": "Single-leg hip thrust",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "glutemed"
    ]
  },
  {
    "name": "Standing cable hip abduction",
    "group": "Legs",
    "primary": [
      "glutemed"
    ],
    "secondary": [
      "glutes"
    ]
  },
  {
    "name": "Resistance band hip abduction",
    "group": "Legs",
    "primary": [
      "glutemed"
    ],
    "secondary": [
      "glutes"
    ]
  },
  {
    "name": "Side-lying band hip abduction",
    "group": "Legs",
    "primary": [
      "glutemed"
    ],
    "secondary": [
      "glutes"
    ]
  },
  {
    "name": "Lateral band walk",
    "group": "Legs",
    "primary": [
      "glutemed"
    ],
    "secondary": [
      "glutes"
    ]
  },
  {
    "name": "Clamshell",
    "group": "Legs",
    "primary": [
      "glutemed"
    ],
    "secondary": [
      "glutes"
    ]
  },
  {
    "name": "Standing cable hip adduction",
    "group": "Legs",
    "primary": [
      "adductors"
    ],
    "secondary": []
  },
  {
    "name": "Side-lying hip adduction",
    "group": "Legs",
    "primary": [
      "adductors"
    ],
    "secondary": []
  },
  {
    "name": "Resistance band hip adduction",
    "group": "Legs",
    "primary": [
      "adductors"
    ],
    "secondary": []
  },
  {
    "name": "Single-leg standing calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Smith machine calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Dumbbell calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Machine standing calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Donkey calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Dumbbell seated calf raise",
    "group": "Legs",
    "primary": [
      "soleus"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Single-leg seated calf raise",
    "group": "Legs",
    "primary": [
      "soleus"
    ],
    "secondary": [
      "calves"
    ]
  },
  {
    "name": "Machine crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Stability ball crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Decline crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Kneeling band crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Seated cable crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Front plank",
    "group": "Core",
    "primary": [
      "abs",
      "obliques"
    ],
    "secondary": []
  },
  {
    "name": "Dead bug",
    "group": "Core",
    "primary": [
      "abs",
      "obliques"
    ],
    "secondary": []
  },
  {
    "name": "Bird dog plank",
    "group": "Core",
    "primary": [
      "abs",
      "obliques"
    ],
    "secondary": [
      "erectors",
      "glutes"
    ]
  },
  {
    "name": "Hollow body hold",
    "group": "Core",
    "primary": [
      "abs",
      "obliques"
    ],
    "secondary": []
  },
  {
    "name": "Pallof press",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Resistance band Pallof press",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Cable trunk rotation",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Seated trunk rotation",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Dumbbell side bend",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Cable side bend",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Bent-knee side plank",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs"
    ]
  },
  {
    "name": "Single-arm dumbbell bench press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "upperchest",
      "frontd",
      "triceps",
      "obliques"
    ]
  },
  {
    "name": "Single-arm incline dumbbell press",
    "group": "Chest",
    "primary": [
      "upperchest"
    ],
    "secondary": [
      "chest",
      "frontd",
      "triceps",
      "obliques"
    ]
  },
  {
    "name": "Dumbbell squeeze press",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "upperchest",
      "frontd",
      "triceps"
    ]
  },
  {
    "name": "Decline dumbbell fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Dumbbell floor fly",
    "group": "Chest",
    "primary": [
      "chest"
    ],
    "secondary": [
      "frontd",
      "upperchest"
    ]
  },
  {
    "name": "Bent-over two-arm dumbbell row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis",
      "erectors",
      "forearm"
    ]
  },
  {
    "name": "Underhand dumbbell row",
    "group": "Back",
    "primary": [
      "lats"
    ],
    "secondary": [
      "midtrap",
      "rhomboids",
      "biceps",
      "brachialis",
      "reard",
      "erectors",
      "forearm"
    ]
  },
  {
    "name": "Wide-elbow dumbbell row",
    "group": "Back",
    "primary": [
      "reard",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "lats",
      "biceps",
      "brachialis",
      "erectors"
    ]
  },
  {
    "name": "Chest-supported single-arm dumbbell row",
    "group": "Back",
    "primary": [
      "lats",
      "midtrap",
      "rhomboids"
    ],
    "secondary": [
      "reard",
      "biceps",
      "brachialis",
      "forearm"
    ]
  },
  {
    "name": "Seated dumbbell shrug",
    "group": "Back",
    "primary": [
      "uppertrap"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Single-arm dumbbell lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap",
      "frontd"
    ]
  },
  {
    "name": "Leaning dumbbell lateral raise",
    "group": "Shoulders",
    "primary": [
      "sided"
    ],
    "secondary": [
      "uppertrap",
      "frontd"
    ]
  },
  {
    "name": "Alternating dumbbell front raise",
    "group": "Shoulders",
    "primary": [
      "frontd"
    ],
    "secondary": [
      "upperchest",
      "sided"
    ]
  },
  {
    "name": "Dumbbell rear delt row",
    "group": "Shoulders",
    "primary": [
      "reard"
    ],
    "secondary": [
      "midtrap",
      "rhomboids",
      "biceps",
      "brachialis"
    ]
  },
  {
    "name": "Incline dumbbell hammer curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "biceps",
      "forearm"
    ],
    "secondary": []
  },
  {
    "name": "Dumbbell reverse curl",
    "group": "Arms",
    "primary": [
      "brachialis",
      "forearm"
    ],
    "secondary": [
      "biceps"
    ]
  },
  {
    "name": "Single-arm dumbbell preacher curl",
    "group": "Arms",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "forearm"
    ]
  },
  {
    "name": "Single-arm overhead dumbbell extension",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "Cross-body dumbbell triceps extension",
    "group": "Arms",
    "primary": [
      "triceps"
    ],
    "secondary": [
      "tricepslong"
    ]
  },
  {
    "name": "Incline dumbbell triceps extension",
    "group": "Arms",
    "primary": [
      "triceps",
      "tricepslong"
    ],
    "secondary": []
  },
  {
    "name": "Dumbbell reverse lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "hamstrings",
      "glutemed"
    ]
  },
  {
    "name": "Dumbbell forward lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "hamstrings",
      "glutemed"
    ]
  },
  {
    "name": "Dumbbell walking lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "hamstrings",
      "glutemed",
      "calves"
    ]
  },
  {
    "name": "Dumbbell Bulgarian split squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "hamstrings",
      "glutemed"
    ]
  },
  {
    "name": "Dumbbell lateral lunge",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes",
      "adductors"
    ],
    "secondary": [
      "hamstrings",
      "glutemed"
    ]
  },
  {
    "name": "Dumbbell sumo squat",
    "group": "Legs",
    "primary": [
      "quads",
      "glutes",
      "adductors"
    ],
    "secondary": [
      "erectors",
      "hamstrings"
    ]
  },
  {
    "name": "Dumbbell single-leg Romanian deadlift",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "glutemed",
      "adductors"
    ]
  },
  {
    "name": "Dumbbell staggered-stance Romanian deadlift",
    "group": "Legs",
    "primary": [
      "hamstrings",
      "glutes"
    ],
    "secondary": [
      "erectors",
      "adductors"
    ]
  },
  {
    "name": "Dumbbell glute bridge",
    "group": "Legs",
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "adductors"
    ]
  },
  {
    "name": "Single-leg dumbbell calf raise",
    "group": "Legs",
    "primary": [
      "calves"
    ],
    "secondary": [
      "soleus"
    ]
  },
  {
    "name": "Dumbbell suitcase carry",
    "group": "Core",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "abs",
      "erectors",
      "forearm",
      "uppertrap"
    ]
  },
  {
    "name": "Dumbbell farmer carry",
    "group": "Core",
    "primary": [
      "forearm",
      "uppertrap"
    ],
    "secondary": [
      "abs",
      "obliques",
      "erectors"
    ]
  },
  {
    "name": "Dumbbell weighted crunch",
    "group": "Core",
    "primary": [
      "abs"
    ],
    "secondary": [
      "obliques"
    ]
  },
  {
    "name": "Dumbbell dead bug",
    "group": "Core",
    "primary": [
      "abs",
      "obliques"
    ],
    "secondary": [
      "frontd"
    ]
  }
];
const MUSCLES={
  "chest": "Pectoralis major – sternocostal region",
  "upperchest": "Pectoralis major – clavicular region",
  "frontd": "Anterior deltoid",
  "sided": "Lateral deltoid",
  "reard": "Posterior deltoid",
  "triceps": "Triceps brachii",
  "tricepslong": "Triceps brachii – long head (also part of triceps)",
  "biceps": "Biceps brachii (both heads)",
  "brachialis": "Brachialis",
  "forearm": "Forearm muscles (including brachioradialis; exact involvement varies)",
  "lats": "Latissimus dorsi",
  "midtrap": "Middle trapezius",
  "uppertrap": "Upper trapezius",
  "rhomboids": "Rhomboids (deep)",
  "quads": "Quadriceps (rectus femoris and three vasti)",
  "glutes": "Gluteus maximus",
  "glutemed": "Gluteus medius / minimus",
  "hamstrings": "Hamstrings (biceps femoris, semitendinosus, semimembranosus)",
  "adductors": "Hip adductors",
  "erectors": "Erector spinae",
  "calves": "Gastrocnemius",
  "soleus": "Soleus",
  "abs": "Rectus abdominis",
  "obliques": "Obliques"
};

const EXERCISE_ALIASES={"Flat dumbbell press": ["Dumbbell bench press", "Flat dumbbell bench press", "DB bench press", "Dumbbell flat bench press"], "Incline dumbbell press": ["Incline dumbbell bench press", "Incline DB press"], "Decline dumbbell press": ["Decline dumbbell bench press"], "One-arm dumbbell row": ["Single-arm dumbbell row", "One arm DB row"], "Dumbbell Romanian deadlift": ["Dumbbell RDL", "DB RDL"], "Arnold press": ["Dumbbell Arnold press"], "Hammer curl": ["Dumbbell hammer curl"], "Cross-body hammer curl": ["Cross-body dumbbell hammer curl"], "Seated hammer curl": ["Seated dumbbell hammer curl"], "Concentration curl": ["Dumbbell concentration curl"], "Spider curl": ["Dumbbell spider curl"], "Zottman curl": ["Dumbbell Zottman curl"], "Goblet squat": ["Dumbbell goblet squat"], "Seated bent-over reverse fly": ["Seated bent-over dumbbell reverse fly"], "Chest-supported reverse fly": ["Chest-supported dumbbell reverse fly"], "Dumbbell shoulder press": ["Dumbbell overhead press", "Standing dumbbell shoulder press"], "Dumbbell reverse fly": ["Dumbbell rear delt fly"], "Dumbbell calf raise": ["Standing dumbbell calf raise"]};
const DUMBBELL_NAMES=["Arnold press", "Concentration curl", "Cross-body hammer curl", "Decline dumbbell press", "Dumbbell Romanian deadlift", "Dumbbell calf raise", "Dumbbell reverse fly", "Dumbbell shoulder press", "Flat dumbbell press", "Hammer curl", "Incline dumbbell press", "One-arm dumbbell row", "Seated hammer curl", "Zottman curl"];
