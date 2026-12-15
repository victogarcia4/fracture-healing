const atlas=[
  {
    "id": 1,
    "name": "Shaft fracture",
    "shape": "Two jagged cortical edges separate across an oblique gap.",
    "site": "Long bone",
    "job": "Interrupts the compact wall and damages local blood vessels.",
    "chapter": 0,
    "group": "Fracture Healing",
    "photo": "Tibia with a long load-bearing shaft"
  },
  {
    "id": 2,
    "name": "Fracture hematoma",
    "shape": "A dark red mass fills the new gap. Fine pale strands cross its surface.",
    "site": "First hours",
    "job": "Traps blood cells in a clot around the broken ends.",
    "chapter": 1,
    "group": "Fracture Healing",
    "photo": ""
  },
  {
    "id": 3,
    "name": "Macrophage",
    "shape": "A large irregular pale cell extends processes among red cells and fine strands.",
    "site": "Inside the clot",
    "job": "Engulfs damaged material during inflammation.",
    "chapter": 2,
    "group": "Fracture Healing",
    "photo": ""
  },
  {
    "id": 4,
    "name": "Angiogenesis",
    "shape": "Fine red branches extend into the pink tissue between pale bone edges.",
    "site": "Repair tissue",
    "job": "Restores local oxygen and nutrient delivery through new capillaries.",
    "chapter": 3,
    "group": "Fracture Healing",
    "photo": ""
  },
  {
    "id": 5,
    "name": "Soft callus",
    "shape": "A bluish flexible cuff with visible fibers spans the break.",
    "site": "Fibrocartilage",
    "job": "Limits movement with a bridge of collagen and cartilage.",
    "chapter": 4,
    "group": "Fracture Healing",
    "photo": ""
  },
  {
    "id": 6,
    "name": "Hard callus",
    "shape": "A thick rough bridge of porous ivory struts joins the two ends.",
    "site": "Woven bone",
    "job": "Stiffens the union with rapidly formed woven bone.",
    "chapter": 5,
    "group": "Fracture Healing",
    "photo": ""
  },
  {
    "id": 7,
    "name": "Remodeling",
    "shape": "A continuous smooth shaft retains a small swelling where the rough bridge used to be.",
    "site": "Restoring the shaft",
    "job": "Reshapes the healed shaft and removes excess repair tissue.",
    "chapter": 6,
    "group": "Fracture Healing",
    "photo": ""
  },
  {
    "id": 8,
    "name": "Lamellar bone",
    "shape": "Repeated concentric layers surround several tiny vascular openings in a section of cortex.",
    "site": "Compact bone",
    "job": "Provides organized mature matrix in the restored compact wall.",
    "chapter": 7,
    "group": "Fracture Healing",
    "photo": "Ground section with an osteon and a central canal"
  }
];
const problems=[["Poor perfusion", "What if capillaries grow into the gap very slowly?", 3], ["Fragile fibers", "What if fibroblasts make very little collagen?", 4], ["Slow deposition", "What if osteoblasts deposit matrix too slowly?", 5], ["Persistent bulge", "What if osteoclast activity falls during late repair?", 6]];
const questions=[
  [
    "What forms first after blood vessels rupture at a break?",
    [
      "Hard callus",
      "Hematoma",
      "Mature osteon"
    ],
    1,
    "Escaped blood clots locally before a structural bridge develops."
  ],
  [
    "Why can bone cells die near a fracture?",
    [
      "Loss of local perfusion",
      "Immediate formation of new osteons",
      "Extra collagen secretion"
    ],
    0,
    "Torn vessels interrupt delivery of oxygen and nutrients."
  ],
  [
    "What helps trap red cells in the clot?",
    [
      "Hydroxyapatite crystals",
      "Fibrin strands",
      "Growth plate cartilage"
    ],
    1,
    "Fibrin forms a mesh that holds cells in the hematoma."
  ],
  [
    "Which cells remove damaged material during inflammation?",
    [
      "Osteocytes",
      "Chondrocytes",
      "Macrophages"
    ],
    2,
    "Macrophages engulf debris and participate in repair signaling."
  ],
  [
    "What does capillary growth restore?",
    [
      "A permanent cartilage joint",
      "Oxygen and nutrient delivery",
      "Immediate load-bearing strength"
    ],
    1,
    "New vessels supply cells building replacement tissue."
  ],
  [
    "What connects the fragments in a soft callus?",
    [
      "Collagen and cartilage",
      "Blood plasma alone",
      "Mature compact bone alone"
    ],
    0,
    "A flexible fibrocartilaginous bridge stabilizes the gap before extensive mineralization."
  ],
  [
    "Which event produces a stiffer callus?",
    [
      "Loss of blood vessels",
      "Breakdown of all collagen",
      "Deposition of woven bone"
    ],
    2,
    "Mineralized woven bone strengthens the temporary bridge."
  ],
  [
    "How is much of the callus cartilage replaced?",
    [
      "Passive stretching",
      "Endochondral ossification",
      "Clotting"
    ],
    1,
    "Bone forms on remnants of a cartilage framework as vessels enter."
  ],
  [
    "Which cells remove excess bone during late repair?",
    [
      "Osteoclasts",
      "Fibroblasts",
      "Platelets"
    ],
    0,
    "Osteoclasts resorb excess callus as osteoblasts rebuild organized matrix."
  ],
  [
    "What is the best evidence of late remodeling?",
    [
      "A new soft cuff only",
      "A fresh clot",
      "A smoother wall with organized lamellae"
    ],
    2,
    "The shaft recovers its contour as woven bone is replaced by lamellar bone."
  ]
];