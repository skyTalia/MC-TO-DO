const checklist = [
  {
    id: "new-world",
    title: "New World",
    tasks: [
      {
        id: "basic-tools",
        title: "Gather basic tools/equipment",
        subtasks: [
          "Collect wood",
          "Craft crafting table",
          "Craft sticks",
          "Craft wooden pickaxe",
          "Mine stone",
          "Craft stone pickaxe",
          "Craft stone axe",
          "Craft stone sword",
          "Craft stone shovel"
        ]
      },
      {
        id: "food-source",
        title: "Gather food source",
        subtasks: [
          "Collect raw meat",
          "Cook food",
          "Collect seeds",
          "Start a small wheat farm"
        ]
      },
      {
        id: "starting-home",
        title: "Build a starting home",
        subtasks: [
          "Choose a safe location",
          "Build walls",
          "Place a door",
          "Place bed",
          "Place crafting table",
          "Place furnace",
          "Light up the area"
        ]
      }
    ]
  },
  {
    id: "early-base",
    title: "Early Base Setup",
    tasks: [
      {
        id: "storage-area",
        title: "Create storage area",
        subtasks: [
          "Craft multiple chests",
          "Separate blocks, food, tools, and valuables",
          "Add signs or labels"
        ]
      },
      {
        id: "farm-area",
        title: "Set up basic farms",
        subtasks: [
          "Build wheat farm",
          "Build sugar cane farm",
          "Create cow pen",
          "Create sheep pen",
          "Breed animals"
        ]
      }
    ]
  },
  {
    id: "mining",
    title: "Mining and Gear Upgrade",
    tasks: [
      {
        id: "iron-stage",
        title: "Upgrade to iron gear",
        subtasks: [
          "Mine iron",
          "Craft shield",
          "Craft iron pickaxe",
          "Craft iron sword",
          "Craft iron armor set"
        ]
      },
      {
        id: "diamond-stage",
        title: "Find diamonds",
        subtasks: [
          "Mine deep underground",
          "Collect diamonds",
          "Craft diamond pickaxe",
          "Mine obsidian"
        ]
      }
    ]
  },
  {
    id: "nether",
    title: "Nether Progression",
    tasks: [
      {
        id: "nether-prep",
        title: "Prepare for the Nether",
        subtasks: [
          "Build Nether portal",
          "Bring food",
          "Bring blocks",
          "Bring gold armor piece",
          "Bring shield",
          "Bring bow and arrows"
        ]
      },
      {
        id: "fortress",
        title: "Find Nether fortress",
        subtasks: [
          "Mark portal coordinates",
          "Find fortress",
          "Collect blaze rods",
          "Collect nether wart",
          "Return safely"
        ]
      }
    ]
  },
  {
    id: "stronghold",
    title: "Stronghold and End Portal",
    tasks: [
      {
        id: "eyes-of-ender",
        title: "Craft Eyes of Ender",
        subtasks: [
          "Collect ender pearls",
          "Turn blaze rods into blaze powder",
          "Craft Eyes of Ender"
        ]
      },
      {
        id: "find-stronghold",
        title: "Find the Stronghold",
        subtasks: [
          "Follow Eyes of Ender",
          "Dig down carefully",
          "Find portal room",
          "Place Eyes of Ender",
          "Set spawn near portal"
        ]
      }
    ]
  },
  {
    id: "ender-dragon",
    title: "Ender Dragon Fight",
    tasks: [
      {
        id: "dragon-prep",
        title: "Prepare for the fight",
        subtasks: [
          "Bring armor",
          "Bring sword",
          "Bring bow",
          "Bring arrows",
          "Bring food",
          "Bring water bucket",
          "Bring blocks",
          "Bring slow falling potions"
        ]
      },
      {
        id: "defeat-dragon",
        title: "Defeat the Ender Dragon",
        subtasks: [
          "Enter End portal",
          "Destroy End crystals",
          "Avoid Endermen",
          "Attack dragon when it lands",
          "Collect XP",
          "Collect dragon egg"
        ]
      }
    ]
  },
  {
    id: "post-dragon-projects",
    title: "Post-Dragon Projects",
    tasks: [
      {
        id: "end-exploration",
        title: "End Exploration",
        subtasks: [
          "Enter the End Gateway",
          "Find an End City",
          "Find an End Ship",
          "Get Elytra",
          "Get Dragon Head",
          "Collect Shulker Shells",
          "Craft Shulker Boxes",
          "Store extra loot in Shulker Boxes"
        ]
      },
      {
        id: "elytra-upgrades",
        title: "Elytra and Travel Upgrades",
        subtasks: [
          "Enchant Elytra with Unbreaking III",
          "Enchant Elytra with Mending",
          "Build sugar cane farm",
          "Build gunpowder farm",
          "Craft rockets",
          "Create rocket storage chest",
          "Build landing pads around important locations"
        ]
      },
      {
        id: "xp-and-repair",
        title: "XP and Repair Setup",
        tutorial: "https://www.youtube.com/watch?v=ulQn534X024",
        subtasks: [
          "Build an Enderman XP farm",
          "Create an enchanting area",
          "Create an anvil repair station",
          "Create backup tools and armor",
          "Add Mending to important gear"
        ]
      },
      {
        id: "villager-breeder",
        title: "Villager Breeder",
        tutorial: "https://www.youtube.com/watch?v=ns0pbWfmV1w",
        subtasks: [
          "Choose a safe village or base area",
          "Move villagers into the breeder",
          "Add beds",
          "Add food source",
          "Create baby villager collection area",
          "Secure the breeder from zombies"
        ]
      },
      {
        id: "villager-trading-hall",
        title: "Villager Trading Hall",
        tutorial: "https://www.youtube.com/watch?v=uxvApVVWE0Q",
        subtasks: [
          "Build trading hall",
          "Move villagers into trading slots",
          "Get Librarian with Mending",
          "Get Librarian with Unbreaking III",
          "Get Librarian with Efficiency V",
          "Get Toolsmith",
          "Get Armorer",
          "Get Farmer",
          "Add zombie curing area",
          "Secure villagers from mobs"
        ]
      },
      {
        id: "iron-farm",
        title: "Iron Farm",
        tutorial: "https://www.youtube.com/watch?v=qqAlTuKYAn0",
        subtasks: [
          "Choose iron farm location",
          "Move villagers into farm",
          "Add zombie or scare mechanic if needed",
          "Build golem spawning platform",
          "Add collection system",
          "Test iron output",
          "Connect iron storage"
        ]
      },
      {
        id: "main-storage",
        title: "Main Storage System",
        subtasks: [
          "Build dedicated storage room",
          "Organize blocks by category",
          "Organize tools and armor",
          "Organize food and mob drops",
          "Add valuables chest",
          "Add Shulker Box storage",
          "Add item frames or signs",
          "Optional: Build automatic item sorter"
        ]
      },
      {
        id: "nether-hub",
        title: "Nether Hub and Fast Travel",
        subtasks: [
          "Build safe Nether hub",
          "Create tunnel to main base",
          "Create tunnel to stronghold",
          "Create tunnel to villages",
          "Create tunnel to farms",
          "Add signs for directions",
          "Use ice boat roads if available",
          "Protect paths from Ghasts"
        ]
      },
      {
        id: "resource-farms",
        title: "Essential Resource Farms",
        subtasks: [
          "Build sugar cane farm",
          "Build bamboo farm",
          "Build tree farm",
          "Build wool farm",
          "Build slime farm",
          "Build honey farm",
          "Build cobblestone or stone generator",
          "Build crop farm",
          "Build animal food farm"
        ]
      },
      {
        id: "mob-drop-farms",
        title: "Mob Drop Farms",
        tutorial: "https://www.youtube.com/watch?v=aYp3C_0Qqdo",
        subtasks: [
          "Build general mob farm",
          "Build creeper farm for gunpowder",
          "Build skeleton farm if spawner is found",
          "Build spider farm if spawner is found",
          "Build blaze farm",
          "Build gold farm",
          "Optional: Build guardian farm"
        ]
      },
      {
        id: "beacon-and-wither",
        title: "Wither and Beacon Setup",
        subtasks: [
          "Collect Wither Skeleton skulls",
          "Prepare safe Wither fight area",
          "Defeat the Wither",
          "Collect Nether Star",
          "Craft Beacon",
          "Build beacon pyramid",
          "Set beacon effect for mining or base area"
        ]
      },
      {
        id: "base-upgrades",
        title: "Permanent Base Upgrades",
        subtasks: [
          "Upgrade starter base into permanent base",
          "Build bedroom",
          "Build map room",
          "Build armory",
          "Build trophy room",
          "Build potion room",
          "Build enchanting room",
          "Build stable or animal barn",
          "Build garden area",
          "Add paths and lighting"
        ]
      },
      {
        id: "mega-projects",
        title: "Mega Projects",
        subtasks: [
          "Build a castle",
          "Build a city or village district",
          "Build custom mountain base",
          "Build floating island",
          "Build large bridge",
          "Build harbor or dock",
          "Build Nether base",
          "Transform an End island",
          "Build statue or monument",
          "Build museum for rare items"
        ]
      },
      {
        id: "advancements",
        title: "Complete More Advancements",
        subtasks: [
          "Minecraft",
          "Stone Age",
          "Getting an Upgrade",
          "Acquire Hardware",
          "Suit Up",
          "Hot Stuff",
          "Isn't It Iron Pick",
          "Not Today, Thank You",
          "Ice Bucket Challenge",
          "Diamonds!",
          "We Need to Go Deeper",
          "Cover Me with Diamonds",
          "Enchanter",
          "Zombie Doctor",
          "Eye Spy",
          "The End?",
          "Nether",
          "Return to Sender",
          "Those Were the Days",
          "Hidden in the Depths",
          "Subspace Bubble",
          "A Terrible Fortress",
          "Who is Cutting Onions?",
          "Oh Shiny",
          "This Boat Has Legs",
          "Uneasy Alliance",
          "War Pigs",
          "Country Lode, Take Me Home",
          "Cover Me in Debris",
          "Spooky Scary Skeleton",
          "Into Fire",
          "Local Brewery",
          "Withering Heights",
          "Bring Home the Beacon",
          "A Furious Cocktail",
          "How Did We Get Here?",
          "The End",
          "Free the End",
          "The Next Generation",
          "Remote Getaway",
          "The End... Again...",
          "You Need a Mint",
          "The City at the End of the Game",
          "Sky's the Limit",
          "Great View From Up Here",
          "Adventure",
          "Voluntary Exile",
          "Is It a Bird?",
          "Is It a Balloon?",
          "Is It a Plane?",
          "Monster Hunter",
          "Monsters Hunted",
          "Sweet Dreams",
          "Hero of the Village",
          "A Throwaway Joke",
          "Take Aim",
          "Very Very Frightening",
          "Sniper Duel",
          "Bullseye",
          "Husbandry",
          "Bee Our Guest",
          "The Parrots and the Bats",
          "Best Friends Forever",
          "Fishy Business",
          "Total Beelocation",
          "A Seedy Place",
          "A Complete Catalogue",
          "Tactical Fishing",
          "Balanced Diet",
          "Serious Dedication",
          "Two by Two"
        ]
      },
      {
        id: "music-discs",
        title: "Collect Every Music Disc",
        subtasks: [
          "13",
          "Cat",
          "Blocks",
          "Chirp",
          "Far",
          "Mall",
          "Mellohi",
          "Stal",
          "Strad",
          "Ward",
          "11",
          "Wait",
          "Pigstep",
          "Otherside",
          "5",
          "Relic",
          "Creator",
          "Creator Music Box",
          "Precipice",
          "Tears",
          "Lava Chicken"
        ]
      },
      {
        id: "armor-trims",
        title: "Collect Every Armor Trim",
        subtasks: [
          "Sentry Armor Trim",
          "Dune Armor Trim",
          "Coast Armor Trim",
          "Wild Armor Trim",
          "Ward Armor Trim",
          "Eye Armor Trim",
          "Vex Armor Trim",
          "Tide Armor Trim",
          "Snout Armor Trim",
          "Rib Armor Trim",
          "Spire Armor Trim",
          "Wayfinder Armor Trim",
          "Shaper Armor Trim",
          "Silence Armor Trim",
          "Raiser Armor Trim",
          "Host Armor Trim",
          "Flow Armor Trim",
          "Bolt Armor Trim"
        ]
      },
      {
        id: "wood-types",
        title: "Collect Every Wood Type",
        subtasks: [
          "Oak Wood",
          "Spruce Wood",
          "Birch Wood",
          "Jungle Wood",
          "Acacia Wood",
          "Dark Oak Wood",
          "Mangrove Wood",
          "Cherry Wood",
          "Pale Oak Wood",
          "Bamboo Block",
          "Crimson Stem",
          "Warped Stem"
        ]
      },
      {
        id: "saplings",
        title: "Collect Every Sapling",
        subtasks: [
          "Oak Sapling",
          "Spruce Sapling",
          "Birch Sapling",
          "Jungle Sapling",
          "Acacia Sapling",
          "Dark Oak Sapling",
          "Mangrove Propagule",
          "Cherry Sapling",
          "Pale Oak Sapling",
          "Azalea",
          "Flowering Azalea",
          "Bamboo",
          "Crimson Fungus",
          "Warped Fungus"
        ]
      },
      {
        id: "mob-heads",
        title: "Collect Every Mob Head Possible",
        subtasks: [
          "Zombie Head",
          "Skeleton Skull",
          "Creeper Head",
          "Wither Skeleton Skull",
          "Player Head",
          "Dragon Head",
          "Piglin Head"
        ]
      },
      {
        id: "rare-blocks",
        title: "Collect Rare Blocks",
        subtasks: [
          "Dragon Egg",
          "Beacon",
          "Conduit",
          "Heart of the Sea",
          "Nether Star",
          "Ancient Debris",
          "Netherite Block",
          "Emerald Ore",
          "Deepslate Emerald Ore",
          "Diamond Ore",
          "Deepslate Diamond Ore",
          "Sponge",
          "Wet Sponge",
          "Sea Lantern",
          "Prismarine",
          "Dark Prismarine",
          "End Rod",
          "Purpur Block",
          "Shulker Box",
          "Crying Obsidian",
          "Respawn Anchor",
          "Lodestone",
          "Gilded Blackstone",
          "Budding Amethyst",
          "Amethyst Cluster",
          "Sculk Catalyst",
          "Sculk Shrieker",
          "Froglight",
          "Ominous Vault",
          "Trial Spawner",
          "Heavy Core",
          "Creaking Heart"
        ]
      },
      {
        id: "map-wall",
        title: "Create a Full Map Wall",
        subtasks: [
          "Choose map wall location",
          "Craft empty maps",
          "Craft item frames",
          "Map starter base area",
          "Map nearby villages",
          "Map stronghold area",
          "Map ocean or coastline",
          "Map Nether portal area",
          "Place maps in correct order",
          "Label important locations"
        ]
      },
      {
        id: "ancient-city",
        title: "Explore Ancient City",
        subtasks: [
          "Find Deep Dark biome",
          "Bring wool blocks",
          "Bring night vision potions",
          "Bring food",
          "Bring hoe for sculk blocks",
          "Avoid triggering sculk shriekers",
          "Loot ancient city chests",
          "Collect echo shards",
          "Collect disc fragments",
          "Collect swift sneak book",
          "Escape safely"
        ]
      },
      {
        id: "warden",
        title: "Defeat the Warden or Escape Safely",
        subtasks: [
          "Prepare escape tunnel",
          "Bring wool blocks",
          "Bring snowballs or eggs for distraction",
          "Bring golden apples",
          "Bring night vision potion",
          "Bring healing items",
          "Avoid direct fight if underprepared",
          "Escape without dying",
          "Optional: Defeat the Warden"
        ]
      }
    ]
  }
];

const todoList = document.getElementById("todoList");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const resetBtn = document.getElementById("resetBtn");

let savedProgress = JSON.parse(localStorage.getItem("mcTodoProgress")) || {};

function saveProgress() {
  localStorage.setItem("mcTodoProgress", JSON.stringify(savedProgress));
}

function renderChecklist() {
  todoList.innerHTML = "";

  checklist.forEach((phase, phaseIndex) => {
    const phaseElement = document.createElement("article");
    phaseElement.className = `phase ${phaseIndex === 0 ? "open" : ""}`;

    const phaseHeader = document.createElement("button");
    phaseHeader.className = "phase-header";

    const phaseTitle = document.createElement("span");
    phaseTitle.className = "phase-title";
    phaseTitle.textContent = phase.title;

    const phaseCount = document.createElement("span");
    phaseCount.className = "phase-count";
    phaseCount.id = `${phase.id}-count`;

    phaseHeader.appendChild(phaseTitle);
    phaseHeader.appendChild(phaseCount);

    phaseHeader.addEventListener("click", () => {
      phaseElement.classList.toggle("open");
    });

    const phaseContent = document.createElement("div");
    phaseContent.className = "phase-content";

    phase.tasks.forEach((task) => {
      const taskElement = document.createElement("div");
      taskElement.className = "task";

      const taskId = task.id;

      const taskRow = createCheckboxRow(taskId, task.title, true);
      taskElement.appendChild(taskRow);

      if (task.tutorial) {
        const tutorialLink = document.createElement("a");
        tutorialLink.href = task.tutorial;
        tutorialLink.target = "_blank";
        tutorialLink.rel = "noopener noreferrer";
        tutorialLink.className = "tutorial-link";
        tutorialLink.textContent = "Watch tutorial";
        taskElement.appendChild(tutorialLink);
      }

      const subtasks = document.createElement("div");
      subtasks.className = "subtasks";

      task.subtasks.forEach((subtask, index) => {
        const subtaskId = `${task.id}-${index}`;
        const subtaskRow = createCheckboxRow(subtaskId, subtask, false, taskId);
        subtasks.appendChild(subtaskRow);
      });

      taskElement.appendChild(subtasks);
      phaseContent.appendChild(taskElement);
    });

    phaseElement.appendChild(phaseHeader);
    phaseElement.appendChild(phaseContent);
    todoList.appendChild(phaseElement);
  });

  updateProgress();
}

function createCheckboxRow(id, title, isMainTask, parentId = null) {
  const row = document.createElement("div");
  row.className = "checkbox-row";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = id;
  checkbox.checked = savedProgress[id] || false;

  const label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = title;

  if (checkbox.checked) {
    label.classList.add("completed-text");
  }

  checkbox.addEventListener("change", () => {
    savedProgress[id] = checkbox.checked;

    label.classList.toggle("completed-text", checkbox.checked);

    if (isMainTask) {
      toggleSubtasks(id, checkbox.checked);
    }

    if (parentId) {
      updateParentTask(parentId);
    }

    saveProgress();
    updateProgress();
  });

  row.appendChild(checkbox);
  row.appendChild(label);

  return row;
}

function toggleSubtasks(taskId, checked) {
  document.querySelectorAll(`input[id^="${taskId}-"]`).forEach((checkbox) => {
    checkbox.checked = checked;
    savedProgress[checkbox.id] = checked;

    const label = document.querySelector(`label[for="${checkbox.id}"]`);
    if (label) {
      label.classList.toggle("completed-text", checked);
    }
  });
}

function updateParentTask(parentId) {
  const subtaskCheckboxes = [...document.querySelectorAll(`input[id^="${parentId}-"]`)];
  const parentCheckbox = document.getElementById(parentId);
  const parentLabel = document.querySelector(`label[for="${parentId}"]`);

  const allSubtasksChecked = subtaskCheckboxes.every((checkbox) => checkbox.checked);

  parentCheckbox.checked = allSubtasksChecked;
  savedProgress[parentId] = allSubtasksChecked;

  if (parentLabel) {
    parentLabel.classList.toggle("completed-text", allSubtasksChecked);
  }
}

function updateProgress() {
  const allCheckboxes = [...document.querySelectorAll('input[type="checkbox"]')];
  const checkedCheckboxes = allCheckboxes.filter((checkbox) => checkbox.checked);

  const percent = allCheckboxes.length
    ? Math.round((checkedCheckboxes.length / allCheckboxes.length) * 100)
    : 0;

  progressText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;

  checklist.forEach((phase) => {
    const phaseTaskIds = [];

    phase.tasks.forEach((task) => {
      phaseTaskIds.push(task.id);

      task.subtasks.forEach((_, index) => {
        phaseTaskIds.push(`${task.id}-${index}`);
      });
    });

    const completedCount = phaseTaskIds.filter((id) => savedProgress[id]).length;
    const totalCount = phaseTaskIds.length;

    const countElement = document.getElementById(`${phase.id}-count`);
    if (countElement) {
      countElement.textContent = `${completedCount}/${totalCount}`;
    }
  });
}

resetBtn.addEventListener("click", () => {
  const confirmReset = confirm("Reset all checklist progress?");

  if (!confirmReset) return;

  savedProgress = {};
  saveProgress();
  renderChecklist();
});

renderChecklist();