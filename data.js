// --- ABOUT ME DATA ---
// You can edit the main bio text here
const aboutData = `
<p class="font-bold text-2xl text-white leading-relaxed">
    Hello! I'm Gagan, a Software Engineer focused on building automation and intelligent systems
    that <span class="bg-[#FF1A2E] px-2 py-0.5">reduce operational friction at scale</span> —
    from cloud infrastructure and Kubernetes tooling to agent-enabled operations.
</p>
<p class="text-gray-300 text-xl leading-relaxed">
    My work spans Azure platform engineering, industrial IoT / maritime edge-to-cloud systems,
    observability, and security automation, alongside a background in robotics and AI-driven autonomous systems.
</p>
<div class="brutal-block-red p-5 rotate-[0.5deg]">
    <p class="text-white font-bold text-lg">
        Currently a Software Engineer at
        <a href="https://www.abb.com/global/en" target="_blank" rel="noopener noreferrer"
            class="underline decoration-4 underline-offset-4 hover:bg-white hover:text-black px-1 transition-colors">ABB</a>
        India, working on
        <strong class="bg-black text-white px-2">Cloud Infrastructure</strong>,
        <strong class="bg-black text-white px-2">Kubernetes MCP</strong>, and
        <strong class="bg-black text-white px-2">Azure Security Automation</strong>.
    </p>
</div>
`;

// --- EXPERIENCE DATA ---
// Add your professional experience here
const allExperience = [
    {
        title: "Software Engineer",
        company: "ABB",
        url: "https://www.abb.com/global/en",
        range: "September 2026 – Present",
        bullets: [
            "Building an Azure-based enterprise SRE observability platform to monitor multi-product ecosystems — API telemetry, ETL pipelines, database ingestion, edge devices, and Kubernetes/Docker infrastructure (Grafana, Prometheus, Loki).",
            "Owning an Azure-native Agentic AI framework for autonomous vulnerability detection and remediation, including closed-loop auto-healing across a large Azure estate (52 subscriptions, ~16,000 images).",
            "Engineered a Kubernetes MCP Server in AKS exposing 38 read-only tools across 6 production clusters (JWT/MSAL auth), plus a pluggable Node.js proxy VS Code extension for secure multi-cluster visibility — used by DevOps and evaluated by Microsoft cloud architects.",
            "Built conversational observability for Genix Health Hub via an observability MCP server integrated with Grafana, Loki, and Prometheus.",
            "Supporting ABB Genix Marine cloud-edge operations: troubleshooting fleet edge-to-cloud bottlenecks and production messaging issues (Apache ActiveMQ Classic / KahaDB on Azure VMSS).",
            "Contributing to multi-tenant authentication portals, UI automation suites, and Ansible-driven infrastructure configuration and deployment pipelines."
        ]
    },
    {
        title: "Associate Software Engineer",
        company: "ABB",
        url: "https://www.abb.com/global/en",
        range: "August 2026",
        bullets: [
            "Converted from internship to full-time Associate Software Engineer at ABB India, Bengaluru.",
            "Continued ownership of cloud infrastructure, observability, and agentic tooling workstreams across Azure and Kubernetes."
        ]
    },
    {
        title: "Software Engineering Intern",
        company: "ABB",
        url: "https://www.abb.com/global/en",
        range: "February 2026 – July 2026",
        bullets: [
            "Joined ABB India as a Software Engineering Intern working on cloud infrastructure, industrial IoT platforms, and Azure/Kubernetes tooling.",
            "Built foundational work for the Kubernetes MCP Server, observability integrations, and Genix Marine edge-to-cloud support that carried into the full-time role."
        ]
    },
    {
        title: "Robotics Software Intern",
        company: "Origin",
        url: "https://origin.tech/",
        range: "January 2026",
        bullets: [
            "Developed on an industrial simulation platform in NVIDIA Isaac Sim, configuring a high-fidelity digital twin of a production robot for testing autonomous behaviours.",
            "Automated an end-to-end pipeline to convert 3D CAD models into simulation-ready USD assets, eliminating manual mesh preparation and significantly reducing asset onboarding time.",
            "Programmatically generated semantic action blocks on wall geometry, enabling structured robot task planning and spatial interaction within the simulation scene."
        ]
    },
    {
        title: "Robotics & Machine Learning Intern",
        company: "Sapien Robotics",
        url: "https://sapienrobotics.ai",
        range: "July 2025 – November 2025",
        bullets: [
            "Developed and optimized reinforcement learning and motion planning pipelines in NVIDIA Isaac Sim and Isaac Lab.",
            "Designed a vision-based pick-and-place system for automated industrial workflows."
        ]

    },
    {
        title: "Drone Manager & Structures Member",
        company: "Edhitha Unmanned Aerial Systems",
        url: "https://www.linkedin.com/company/edhitha-uas/",
        range: "January 2023 – September 2024",
        bullets: [
            "Led the design and fabrication of autonomous drones, including a 25-kg heavy-lift quadcopter for search-and-rescue.",
            "**Achievement:** Won 1st Place in Technical Design (out of 69 teams) at SUAS 2024 - Robonation."
        ]
    }
];

// --- PROJECT DATA ---
// Add all your projects here.
//
// id: A unique string for each project
// mediaType: Can be 'image', 'video', or 'none'
// mediaSrc: The path to your file (e.g., 'assets/project.mp4' or 'assets/project.jpg')
// aspect: (Optional) '9:16' for vertical videos
// poster: (Optional) An image to show before a video plays
// github: The link to the repository
//
const allProjects = [
    {
        id: 'schneider-cobot',
        title: 'Cobot Pick & Place for Schneider Electric',
        description: '<p>Leading the integration of a Lexium 12S cobot for an automated bin-picking task. This system uses AprilTags for high-precision positioning and a YOLOv11 classification model for real-time object identification and error handling.</p>',
        mediaType: 'video',
        mediaSrc: 'assets/schneider.mp4',
        aspect: '9:16', // Added for vertical video
        poster: 'assets/schneider.jpg', // Example poster
        tags: ['ROS 2', 'YOLOv11', 'AprilTags', 'Cobot Integration'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'isaaclab-mimic',
        title: 'Teleoperation and Imitation Learning with Isaac Lab Mimic',
        description: `<p>Developed a teleoperation and imitation learning pipeline using <b>NVIDIA Isaac Lab Mimic</b> to teach a Franka Emika Panda robot to stack cubes autonomously.</p>
        <p>Collected expert demonstrations via teleoperation and used <b>Isaac Lab Mimic</b> to automatically generate synthetic datasets, scaling limited human demonstrations into large datasets for imitation learning. Trained a <b>Behavior Cloning (BC)</b> policy using <b>Robomimic</b>.</p>
        <p>Implemented full pipeline: teleoperation → data collection (HDF5) → automatic data generation → policy training → result visualization and checkpoint evaluation.</p>`,
        mediaType: 'video',
        mediaSrc: 'assets/Imitation Learning.mp4',
        poster: 'assets/Imitation Learning.jpg',
        tags: ['NVIDIA Isaac Lab', 'Teleoperation', 'Imitation Learning', 'Franka Emika', 'Robomimic', 'XR'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'synthetic-data',
        title: 'Synthetic Data Generation in Isaac Sim',
        description: '<p>Utilized NVIDIA Isaac Sim to generate high-fidelity synthetic datasets for training deep learning models. This process involved extensive use of domain randomization (textures, lighting, object placement) and data replication to create robust models that generalize well to real-world scenarios.</p>',
        mediaType: 'video',
        mediaSrc: 'assets/data_gen.mp4',
        poster: 'assets/data_gen.jpg', // Example poster
        tags: ['NVIDIA Isaac Sim', 'Synthetic Data', 'Domain Randomization', 'Data Replication'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'complex-pick-place',
        title: 'Pick & Place with Complex Meshes in Isaac Sim',
        description: '<p>Developed a pick and place pipeline in Isaac Sim for objects with complex, non-convex meshes. This system used a kinematics-based solver for motion planning and grasp execution, focusing on reliable handling of challenging geometries in a simulated environment.</p>',
        mediaType: 'video',
        mediaSrc: 'assets/Pick_place.mp4', // Re-using this video as a placeholder
        poster: 'assets/Pick_place.jpg', // Example poster
        tags: ['NVIDIA Isaac Sim', 'Pick & Place', 'Kinematics', 'Motion Planning'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'rmpflow',
        title: 'RMPflow Obstacle Avoidance with Franka Arm',
        description: '<p>Implemented RMPflow (Robotic Motion Policies) on a Franka Emika Panda arm in Isaac Sim. This project focused on real-time, reactive obstacle avoidance, allowing the robot to dynamically adjust its trajectory to avoid unforeseen objects while moving towards its goal.</p>',
        mediaType: 'video',
        mediaSrc: 'assets/rmpflow.mp4',
        poster: 'assets/rmpflow.jpg', // Example poster
        tags: ['NVIDIA Isaac Sim', 'RMPflow', 'Obstacle Avoidance', 'Franka Emika'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'turtlebot-isaac',
        title: 'TurtleBot 3 Simulation with ROS 2 Bridge',
        description: '<p>Built a simulation environment for the TurtleBot 3 in NVIDIA Isaac Sim, fully integrated with ROS 2. This setup included teleoperation control, publishing camera and Lidar data, and full visualization in RViz2, creating a complete digital twin for algorithm testing.</p>',
        mediaType: 'video',
        mediaSrc: 'assets/turtlebot.mp4',
        aspect: '9:16', // Added for vertical video
        poster: 'assets/turtlebot.jpg', // Example poster
        tags: ['NVIDIA Isaac Sim', 'ROS 2', 'TurtleBot3', 'RViz2', 'Lidar'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'turtlebot-gazebo',
        title: 'TurtleBot Waypoint Trajectory Tracker (Gazebo)',
        description: `
            <p>A complete autonomous navigation pipeline in ROS 2 for a TurtleBot in Gazebo. The system takes discrete waypoints and intelligently navigates, respecting the robot's physical limits.</p>
            <h4>System Components</h4>
            <ul>
                <li><strong>Path Smoother:</strong> Uses Natural Cubic Splines to transform coarse waypoints into a smooth, continuous geometric path.</li>
                <li><strong>Trajectory Generator:</strong> Creates a time-parameterized trajectory with a Trapezoidal Velocity Profile, ensuring the robot respects velocity, acceleration, and curvature limits (slowing down on turns).</li>
                <li><strong>Trajectory Tracker:</strong> Implements a Pure Pursuit controller to calculate and publish <code>/cmd_vel</code> messages, enabling the robot to follow the generated trajectory accurately.</li>
            </ul>
            <p>The entire system is visualized in RViz, showing the waypoints, the smoothed path, and the robot's real-time tracking.</p>
        `,
        mediaType: 'video',
        mediaSrc: 'assets/turtlebot2.mp4',
        poster: 'assets/turtlebot2.jpg', // Example poster
        tags: ['ROS 2', 'Gazebo', 'RViz2', 'Pure Pursuit', 'Cubic Spline', 'Navigation'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'franka-teleop',
        title: 'Franka Arm Teleoperation in Isaac Sim',
        description: '<p>Developed a teleoperation system to control a Franka Emika Panda arm within NVIDIA Isaac Sim using a Logitech Extreme 3D Pro Joystick. This project bridges physical joystick inputs to simulated robotic control for intuitive manipulation.</p>',
        mediaType: 'video',
        mediaSrc: 'assets/teleop.mp4',
        poster: 'assets/teleop.jpg', // Example poster
        tags: ['NVIDIA Isaac Sim', 'Python', 'Teleoperation', 'Robotics'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'sar-uav',
        title: 'High-Performance S&R UAV',
        description: '<p>Engineered and fabricated a 25-kg heavy-lift quadcopter for search-and-rescue, achieving a 1.8 FOS ratio. This project won 1st Place in Technical Design at SUAS 2024.</p>',
        mediaType: 'image',
        mediaSrc: 'assets/drone.jpg',
        poster: '',
        tags: ['SolidWorks', 'Fusion 360', 'UAV Design', 'Simulation'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'osm-router',
        title: 'Flask-OSM-AStar-Router',
        description: `
            <p>A web application demonstrating A* pathfinding on OpenStreetMap (OSM) data for driving routes. This project uses Flask for the backend, Leaflet.js for the interactive map display, and calculates the estimated fastest driving route between two user-selected points, considering road types and speed limits.</p>
        `, // <-- FIXED: Removed comma from inside the backticks
        mediaType: 'image',
        mediaSrc: 'assets/astar.png',
        poster: '',
        tags: ['Python', 'Flask', 'NetworkX', 'A* Algorithm', 'pyrosm', 'Leaflet.js'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'nlp-control',
        title: 'Natural Language Robot Control',
        description: '<p>Built a pipeline integrating voice input, AI planning, and robot execution in Gazebo. The system uses an LLM to interpret commands and MongoDB to manage task workflows.</p>',
        mediaType: 'image',
        mediaSrc: 'assets/nlp+ros2.png',
        poster: '',
        tags: ['Python', 'ROS 2', 'LLM', 'Gazebo', 'MongoDB'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'keras-classifier',
        title: 'Keras Alphabet Classifier',
        description:
            `<p>This project implements a Convolutional Neural Network (CNN) for recognizing handwritten English alphabets (A-Z) using the Kaggle A-Z Handwritten Data dataset.</p>
            <h4>Features</h4>
            <ul>
                <li>Data preprocessing and normalization of 28x28 grayscale images.</li>
                <li>CNN architecture with convolutional, batch normalization, max pooling, dropout, and dense layers.</li>
                <li>Model evaluation with accuracy metrics and visualization of training progress.</li>
            </ul>`,
        mediaType: 'none',
        mediaSrc: '',
        poster: '',
        tags: ['Python', 'Keras', 'TensorFlow', 'CNN', 'Computer Vision'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'ocr-embeddings',
        title: 'OCR & Image Embeddings for Price Prediction',
        description: '<p>Developed an end-to-end machine learning pipeline to predict product prices. This project involved advanced feature engineering, text embeddings (SentenceTransformers), image embeddings (CLIP), and OCR (EasyOCR) to build a robust model.</p>',
        mediaType: 'none',
        mediaSrc: '',
        poster: '',
        tags: ['Python', 'Machine Learning', 'CLIP', 'EasyOCR', 'XGBoost'],
        github: 'https://github.com/Gagan-v04'
    },
    {
        id: 'action-prediction',
        title: 'Robotic Action Duration Prediction',
        description: '<p>Developed an ML model to predict robotic action duration from operational data. Employed automated feature selection (RFECV) and stacked ensembles to maximize accuracy.</p>',
        mediaType: 'none',
        mediaSrc: '',
        poster: '',
        tags: ['Machine Learning', 'Python', 'Scikit-learn', 'RFECV'],
        github: 'https://github.com/Gagan-v04'
    }
];
