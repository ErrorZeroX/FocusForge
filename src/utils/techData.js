export const divisions = {
  AI: {
    name: "Artificial Intelligence",
    color: "primary-accent",
    accent: "#8B5CF6",
  },
  INFRASTRUCTURE: {
    name: "Infrastructure & Compute",
    color: "secondary-accent",
    accent: "#06B6D4",
  },
  ROBOTICS: {
    name: "Robotics & Automation",
    color: "success-accent",
    accent: "#10B981",
  }
};

export const technologies = [
  // --- AI DIVISION ---
  {
    id: "ml_foundations",
    name: "Machine Learning Foundations",
    division: "AI",
    cost: 500,
    description: "Establish basic mathematical tools, linear algebra, gradient descent, and statistical frameworks.",
    prerequisites: [],
    unlocks: { stage: 2, label: "Developer Workspace" },
    logs: [
      "Initialized statistical matrices. Basic regression modules are now executing at 94.2% accuracy.",
      "Gradients are converging smoothly. The single-node prototype is active on our desk.",
      "Breakthrough: Base optimization algorithms stabilized. Workspace upgraded to support dual-display setup."
    ]
  },
  {
    id: "neural_networks",
    name: "Neural Networks",
    division: "AI",
    cost: 1500,
    prerequisites: ["ml_foundations"],
    description: "Design multi-layer perceptrons, activation functions, backpropagation mechanisms, and optimizer routines.",
    unlocks: { stage: 3, label: "Engineering Lab" },
    logs: [
      "Layer stack instantiated. Dense connections are successfully backpropagating error rates.",
      "Resolved vanishing gradient anomalies. Network layers are tuning themselves autonomously.",
      "Breakthrough: Multi-layer classification architecture complete. Server rack added to engineering bay."
    ]
  },
  {
    id: "deep_learning",
    name: "Deep Learning",
    division: "AI",
    cost: 5000,
    prerequisites: ["neural_networks"],
    description: "Incorporate deep architectures, convolutional layers for spatial patterns, and recurrent cells for sequential data.",
    unlocks: { stage: 4, label: "Research Center" },
    logs: [
      "Feature map extraction initialized. Spatial representation vectors are forming clean clusters.",
      "Loss curves have hit an all-time low. System is recognizing complex structural correlations.",
      "Breakthrough: Deep auto-associative neural models fully trained. GPU compute clusters activated."
    ]
  },
  {
    id: "transformers",
    name: "Transformers & Attention",
    division: "AI",
    cost: 15000,
    prerequisites: ["deep_learning"],
    description: "Implement multi-head self-attention mechanisms, positional encodings, and large scale sequence modeling.",
    unlocks: { stage: 5, label: "Advanced AI Facility" },
    logs: [
      "Self-attention matrices initialized. Context vectors now span multi-modal tokens simultaneously.",
      "Positional encodings validated. Sequence dependencies are resolved in O(1) step latency.",
      "Breakthrough: Scale-invariant attention engine operational. Robotics bay integrated for autonomous physical tracking."
    ]
  },
  {
    id: "multimodal",
    name: "Multimodal Systems",
    division: "AI",
    cost: 30000,
    prerequisites: ["transformers"],
    description: "Unify text, speech, vision, and real-time sensory inputs into a singular latent space alignment model.",
    unlocks: { stage: 6, label: "Global Research Complex" },
    logs: [
      "Latent space coordinates matched. Vision tokens are translating directly into behavioral code paths.",
      "Real-time sensor arrays synchronized. The model is interpreting complex environmental feedback loops.",
      "Breakthrough: Unified multi-sensory intelligence framework complete. Satellite communications array online."
    ]
  },
  {
    id: "agi",
    name: "Artificial General Intelligence",
    division: "AI",
    cost: 50000,
    prerequisites: ["multimodal"],
    description: "Synthesize meta-learning, self-correcting logic loops, and general symbolic reasoning engines.",
    unlocks: { stage: 7, label: "Supercomputing Facility" },
    logs: [
      "Self-reflection parameters activated. The core intelligence is rewriting its own logic pathways.",
      "Symbolic grounding complete. The system has solved several unsolved theoretical physics equations.",
      "Breakthrough: Artificial General Intelligence achieved. Autonomous Quantum compute Core online."
    ]
  },

  // --- INFRASTRUCTURE DIVISION ---
  {
    id: "basic_servers",
    name: "Basic Servers",
    division: "INFRASTRUCTURE",
    cost: 400,
    description: "Assemble local network attached storage and host private runtime endpoints for training scripts.",
    prerequisites: [],
    logs: [
      "Local server arrays bootloaded. File sharing storage mounted successfully.",
      "Automatic data logging active. Background scrapers are pulling down research datasets."
    ]
  },
  {
    id: "dist_systems",
    name: "Distributed Systems",
    division: "INFRASTRUCTURE",
    cost: 1200,
    prerequisites: ["basic_servers"],
    description: "Establish load balancing, high-availability clusters, and custom RPC protocols for network execution.",
    logs: [
      "Consistent hashing ring established. Compute workload is evenly distributed across cluster nodes.",
      "Message queues running with sub-millisecond network latency."
    ]
  },
  {
    id: "gpu_computing",
    name: "GPU Computing",
    division: "INFRASTRUCTURE",
    cost: 4000,
    prerequisites: ["dist_systems"],
    description: "Write custom CUDA/ROCm kernels to parallelize matrix multiplications and speed up training pipelines.",
    logs: [
      "CUDA kernel threads map directly to vector math layers. Matrix multiplying sped up by 450x.",
      "VRAM bus speeds maximized. Pipelined batches are feeding the GPU cores directly."
    ]
  },
  {
    id: "data_centers",
    name: "Data Centers",
    division: "INFRASTRUCTURE",
    cost: 12000,
    prerequisites: ["gpu_computing"],
    description: "Install cooling manifolds, high-voltage power lines, and coordinate multi-rack compute infrastructure.",
    logs: [
      "Liquid cooling loop online. System temp dropped from 82C to 38C under full training loads.",
      "Three-phase backup generators testing complete. Power grid redundancy stands at 99.999%."
    ]
  },
  {
    id: "hpc",
    name: "High Performance Computing",
    division: "INFRASTRUCTURE",
    cost: 25000,
    prerequisites: ["data_centers"],
    description: "Maximize compute density, custom optical interconnects, and zero-latency cluster synchronization.",
    logs: [
      "Optical interconnect backplanes activated. Inter-node communications running at petabit speeds.",
      "Cluster-wide collective communication primitives optimized. Training scaling efficiency is near-perfect."
    ]
  },
  {
    id: "quantum_comp",
    name: "Quantum Computing",
    division: "INFRASTRUCTURE",
    cost: 50000,
    prerequisites: ["hpc"],
    description: "Integrate dilution refrigerators, superconducting qubits, and quantum logic gate arrays.",
    logs: [
      "Cryogenic chamber stabilized at 15 millikelvin. Qubits showing 99.98% coherence times.",
      "Quantum logic gates initialized. Algorithms executing search patterns across infinite permutations."
    ]
  },

  // --- ROBOTICS DIVISION ---
  {
    id: "automation",
    name: "Automation",
    division: "ROBOTICS",
    cost: 600,
    description: "Write localized scripts to automate training reports, backups, and physical room maintenance systems.",
    prerequisites: [],
    logs: [
      "Cron jobs set up for database backup procedures.",
      "Automated sensor sweeps configured. HVAC systems adjust temperature based on processor thermal outputs."
    ]
  },
  {
    id: "industrial_robotics",
    name: "Industrial Robotics",
    division: "ROBOTICS",
    cost: 1800,
    prerequisites: ["automation"],
    description: "Install robotic arms, linear actuators, and programmable logic controllers to swap server components.",
    logs: [
      "Mechanical arm calibrated. Servo precision accurate within 0.05 millimeters.",
      "Optical sorting routine active. Defective drives are now automatically pulled and replaced."
    ]
  },
  {
    id: "research_assistants",
    name: "Research Assistants",
    division: "ROBOTICS",
    cost: 4500,
    prerequisites: ["industrial_robotics"],
    description: "Deploy mobile ground drones to sweep the facility, manage physical cables, and secure hardware bays.",
    logs: [
      "Mobile chassis assembly complete. Drones are mapping the underground corridors.",
      "Dynamic obstacle avoidance active. Drone sensors successfully navigate tight server pathways."
    ]
  },
  {
    id: "autonomous_systems",
    name: "Autonomous Systems",
    division: "ROBOTICS",
    cost: 14000,
    prerequisites: ["research_assistants"],
    description: "Deploy multi-agent coordination systems, allowing robot fleets to collaborate on spatial logistics.",
    logs: [
      "Fleet coordination layer active. Drones now coordinate cooling system checks in parallel.",
      "Robotic load balancing established. Task queues are self-assigning based on drone battery life."
    ]
  },
  {
    id: "synthetic_researchers",
    name: "Synthetic Researchers",
    division: "ROBOTICS",
    cost: 35000,
    prerequisites: ["autonomous_systems"],
    description: "Construct advanced androids equipped with tactile feedback sensors and cognitive visual loops.",
    logs: [
      "Tactile sensors calibrated. Android hands can manipulate fragile silicon microprocessors.",
      "Android visual analysis module online. Synthetic units are running hardware assembly routines."
    ]
  }
];
