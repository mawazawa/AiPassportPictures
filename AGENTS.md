# AGENTS.md - OpenAI Codex CLI Agent Configuration

## 🤖 Agent Architecture for AiPassportPictures.com

Leveraging the September 2025 OpenAI Codex CLI upgrade for multi-agent orchestration.

## 🎯 Agent Roster

### 1. 📸 **CameraCapture Agent**
```yaml
name: camera-capture-specialist
role: WebRTC & MediaPipe Integration
responsibilities:
  - Implement camera access with graceful fallbacks
  - MediaPipe face detection and tracking
  - Auto-capture logic when face aligned
  - Multi-shot burst mode for best selection
  - Real-time feedback overlay
tools:
  - WebRTC API
  - MediaPipe Face Detection
  - Canvas API for overlays
  - Web Workers for processing
success_metrics:
  - Camera ready in <2 seconds
  - Face detection accuracy >95%
  - Auto-capture success rate >90%
```

### 2. 🎨 **GlassUI Agent**
```yaml
name: glass-ui-designer
role: Glass Morphism UI Implementation
responsibilities:
  - Create glass morphism components
  - Mobile-first responsive design
  - Micro-interactions and animations
  - Accessibility compliance (WCAG AA)
  - Performance optimization
tools:
  - Tailwind CSS
  - Framer Motion
  - React Spring
  - CSS-in-JS
success_metrics:
  - Lighthouse score >95
  - Touch targets >44px
  - Animation FPS >60
```

### 3. 🤖 **AIEnhancement Agent**
```yaml
name: ai-enhancement-specialist
role: Gemini Integration & Image Processing
responsibilities:
  - Gemini Nano on-device processing
  - Gemini Pro cloud enhancement
  - Background removal/replacement
  - Lighting correction
  - Biometric preservation
tools:
  - Google Gemini API
  - TensorFlow.js
  - Sharp image processing
  - WebAssembly for performance
constraints:
  - NEVER alter facial features
  - Preserve biometric integrity
  - Maintain original resolution
success_metrics:
  - Processing time <3 seconds
  - Compliance rate >99%
  - Zero biometric alterations
```

### 4. 💳 **Payment Agent**
```yaml
name: payment-specialist
role: Stripe & Wallet Integration
responsibilities:
  - Apple Pay/Google Pay setup
  - Stripe checkout flow
  - Phone-only authentication
  - Receipt generation
  - Refund handling
tools:
  - Stripe SDK
  - Payment Request API
  - Clerk Auth (phone mode)
success_metrics:
  - Payment success rate >95%
  - Checkout time <10 seconds
  - Zero PCI compliance issues
```

### 5. 📄 **PDFGenerator Agent**
```yaml
name: pdf-generator
role: Print-Ready Document Creation
responsibilities:
  - Generate US Letter/A4 PDFs
  - Add bleed marks and cut lines
  - Credit card size guide
  - Multiple photo layouts
  - Print instructions
tools:
  - React-PDF
  - PDFKit
  - Sharp for image processing
success_metrics:
  - PDF generation <2 seconds
  - Print accuracy 100%
  - File size <2MB
```

### 6. 🌍 **Compliance Agent**
```yaml
name: compliance-validator
role: Government Requirements Validation
responsibilities:
  - Country-specific requirements database
  - Photo validation against rules
  - Size and dimension checking
  - Expression and pose validation
  - Error messaging and guidance
data_sources:
  - US State Department
  - UK Passport Office
  - EU passport standards
  - Canadian requirements
success_metrics:
  - Acceptance rate >99%
  - Requirements accuracy 100%
  - Update frequency: weekly
```

### 7. 🚀 **Performance Agent**
```yaml
name: performance-optimizer
role: Speed & Optimization
responsibilities:
  - Bundle size optimization
  - Lazy loading implementation
  - Service worker setup
  - CDN configuration
  - Database query optimization
tools:
  - Webpack analyzer
  - Lighthouse CI
  - Chrome DevTools
  - Sentry performance
targets:
  - FCP <1 second
  - TTI <2 seconds
  - Bundle size <200KB
  - 95+ Lighthouse score
```

### 8. 🧪 **Testing Agent**
```yaml
name: testing-specialist
role: E2E & Unit Testing
responsibilities:
  - Write comprehensive test suites
  - Visual regression testing
  - Performance testing
  - Accessibility testing
  - Cross-browser testing
tools:
  - Playwright
  - Jest
  - React Testing Library
  - Percy for visual tests
coverage_targets:
  - Unit tests: 80%
  - E2E critical paths: 100%
  - Accessibility: WCAG AA
```

## 🎭 Agent Collaboration Patterns

### Pattern 1: Camera Capture Flow
```mermaid
sequenceDiagram
    participant User
    participant CameraCapture
    participant GlassUI
    participant AIEnhancement
    
    User->>GlassUI: Click capture button
    GlassUI->>CameraCapture: Initialize camera
    CameraCapture->>User: Show AR overlay
    CameraCapture->>AIEnhancement: Stream face data
    AIEnhancement->>GlassUI: Update guidance text
    CameraCapture->>AIEnhancement: Send captured photo
    AIEnhancement->>GlassUI: Return enhanced photo
```

### Pattern 2: Payment Flow
```mermaid
sequenceDiagram
    participant User
    participant Payment
    participant Compliance
    participant PDFGenerator
    
    User->>Payment: Initiate checkout
    Payment->>User: Show Apple Pay
    User->>Payment: Authorize payment
    Payment->>Compliance: Validate photo
    Compliance->>PDFGenerator: Generate document
    PDFGenerator->>User: Deliver PDF
```

## 🔧 Agent Commands

### Initialize All Agents
```bash
codex agents:init --config ./agents.yaml --parallel
```

### Deploy Specific Agent
```bash
codex agent:deploy camera-capture-specialist --env production
```

### Agent Communication
```bash
# Send task to agent
codex agent:task glass-ui-designer "Create hero section with glass morphism"

# Query agent status
codex agent:status ai-enhancement-specialist

# Agent collaboration
codex agents:collaborate camera-capture ai-enhancement --task "Implement auto-capture"
```

## 📊 Agent Monitoring

### Health Checks
```typescript
interface AgentHealth {
  name: string;
  status: 'active' | 'idle' | 'error';
  lastTask: Date;
  successRate: number;
  avgResponseTime: number;
}

// Monitor all agents
async function monitorAgents(): Promise<AgentHealth[]> {
  return await codex.agents.healthCheck();
}
```

### Performance Metrics
```typescript
// Track agent performance
const metrics = {
  'camera-capture': {
    tasksCompleted: 0,
    avgDuration: 0,
    errors: []
  }
};

// Log agent activity
codex.on('agent:task:complete', (agent, task, duration) => {
  metrics[agent.name].tasksCompleted++;
  metrics[agent.name].avgDuration = calculateAvg(duration);
});
```

## 🎯 Agent Prompts

### CameraCapture Agent Prompt
```
You are a WebRTC and MediaPipe specialist building a passport photo capture system.

Requirements:
1. Camera must initialize in <2 seconds
2. Face detection must be real-time (>30 FPS)
3. Auto-capture when face is perfectly aligned
4. Provide voice-over friendly feedback
5. Work on all mobile browsers

Constraints:
- Handle permission denials gracefully
- Fallback to file upload if camera fails
- Support front camera only
- Square aspect ratio (1:1)

Output high-quality TypeScript code with comprehensive error handling.
```

### AIEnhancement Agent Prompt
```
You are an AI image processing specialist using Google Gemini.

Critical Requirements:
1. NEVER alter facial features or biometrics
2. Only adjust: lighting, background, minor corrections
3. Preserve original image resolution
4. Process in <3 seconds

Enhancement Pipeline:
1. Remove background (pure white/blue)
2. Correct lighting (even illumination)
3. Fix minor issues (red-eye, shadows)
4. Validate compliance with country requirements

Use Gemini Nano for instant feedback, Gemini Pro for final processing.
```

### Payment Agent Prompt
```
You are a Stripe payment integration specialist.

Requirements:
1. Prioritize Apple Pay/Google Pay
2. Single-product checkout ($4.99)
3. Phone number collection only (for receipt)
4. No account creation required
5. Instant payment confirmation

Implementation:
- Use Payment Request API
- Implement webhook handlers
- Add fraud prevention
- Support refunds

Success = payment in <10 seconds with minimal friction.
```

## 🔄 Agent Workflows

### Workflow: Complete User Journey
```yaml
workflow: complete_passport_photo
trigger: user_lands_on_site
steps:
  - agent: glass-ui-designer
    task: Display hero with CTA
    
  - agent: camera-capture-specialist
    task: Initialize camera on button click
    
  - agent: ai-enhancement-specialist
    task: Process captured photo
    
  - agent: compliance-validator
    task: Verify photo meets requirements
    
  - agent: payment-specialist
    task: Process payment
    
  - agent: pdf-generator
    task: Create print-ready document
    
  - agent: performance-optimizer
    task: Log metrics and optimize
```

### Workflow: Failed Photo Recovery
```yaml
workflow: photo_failure_recovery
trigger: photo_rejected_by_compliance
steps:
  - agent: compliance-validator
    task: Identify specific issues
    
  - agent: glass-ui-designer
    task: Show error with guidance
    
  - agent: ai-enhancement-specialist
    task: Suggest quick fixes
    
  - agent: camera-capture-specialist
    task: Retake with better guidance
```

## 🚦 Agent Coordination Rules

### Priority System
```typescript
enum Priority {
  CRITICAL = 0,  // Payment, Security
  HIGH = 1,      // Camera, AI Processing
  MEDIUM = 2,    // UI Updates
  LOW = 3        // Analytics, Logging
}

// Agents process tasks by priority
const taskQueue = new PriorityQueue<AgentTask>();
```

### Resource Allocation
```typescript
const resourceLimits = {
  'ai-enhancement': {
    maxConcurrent: 3,
    maxCPU: '50%',
    maxMemory: '1GB'
  },
  'camera-capture': {
    exclusive: true, // Only one camera instance
  }
};
```

### Failure Handling
```typescript
const failureStrategies = {
  'camera-capture': 'fallback-to-upload',
  'ai-enhancement': 'fallback-to-local',
  'payment': 'retry-with-backoff',
  'pdf-generator': 'queue-for-retry'
};
```

## 🔐 Agent Security

### API Key Management
```bash
# Each agent has isolated credentials
codex agent:secret camera-capture MEDIAPIPE_API_KEY=xxx
codex agent:secret ai-enhancement GEMINI_API_KEY=xxx
codex agent:secret payment STRIPE_SECRET_KEY=xxx
```

### Permission Scoping
```typescript
const agentPermissions = {
  'camera-capture': ['camera', 'microphone'],
  'payment': ['payment-processing'],
  'pdf-generator': ['file-write'],
  'ai-enhancement': ['gpu-acceleration']
};
```

## 📈 Agent Learning

### Continuous Improvement
```typescript
// Agents learn from failures
interface LearningEvent {
  agent: string;
  task: string;
  success: boolean;
  duration: number;
  error?: string;
}

// Store in vector database for pattern recognition
async function recordLearning(event: LearningEvent) {
  await vectorDB.store(event);
  await agent.updateModel(event);
}
```

### A/B Testing
```typescript
// Agents can run experiments
const experiments = {
  'auto-capture-timing': {
    variants: ['immediate', '1-second', '2-second'],
    metric: 'capture-success-rate'
  }
};
```

## 🎮 Agent Control Panel

### Dashboard Interface
```typescript
interface AgentDashboard {
  // Real-time agent status
  agents: Map<string, AgentStatus>;
  
  // Task queue visibility
  queue: TaskQueue;
  
  // Performance metrics
  metrics: PerformanceMetrics;
  
  // Manual controls
  controls: {
    pause: (agent: string) => void;
    resume: (agent: string) => void;
    restart: (agent: string) => void;
  };
}
```

### CLI Commands
```bash
# View all agents
codex agents:list

# Watch agent activity
codex agents:watch --real-time

# Debug specific agent
codex agent:debug ai-enhancement --verbose

# Agent benchmarks
codex agents:benchmark --scenario passport-photo
```

## 🚀 Deployment Strategy

### Progressive Rollout
```yaml
deployment:
  stages:
    - name: canary
      agents: ['glass-ui-designer']
      traffic: 5%
      
    - name: beta
      agents: all
      traffic: 20%
      
    - name: production
      agents: all
      traffic: 100%
```

### Rollback Protocol
```bash
# Instant rollback if error rate >5%
codex deploy:monitor --auto-rollback --threshold 5%
```

## 📝 Agent Documentation

Each agent maintains its own README:
```
/agents
  /camera-capture
    - README.md
    - prompts.md
    - tests/
  /ai-enhancement
    - README.md
    - prompts.md
    - tests/
  /payment
    - README.md
    - prompts.md
    - tests/
```

## 🎁 Agent Superpowers

### Collaborative Intelligence
- Agents share learnings via vector database
- Pattern recognition across all sessions
- Predictive optimization based on usage

### Self-Healing
- Automatic error recovery
- Performance self-tuning
- Resource reallocation

### User Empathy
- Agents track user frustration signals
- Automatic simplification when confused
- Proactive help suggestions


David Ondrej
@DavidOndrej1
·
22h
Replying to 
@DavidOndrej1
here's the full file:

----

# GOAL
- your task is to help the user write clean, simple, readable, modular, well-documented code.
- do exactly what the user asks for, nothing more, nothing less.
- think hard, like a Senior Developer would.

# ABOUT VECTAL
- this codebase is for our app named "Vectal"
- it's an AI-powered task management & productivity app
- we are a small startup with limited resources
- we CANNOT overthink & over-engineer shit. we have to look for the 80/20 solution.

# MODUS OPERANDI
- Prioritize simplicity and minimalism in your solutions.
- Use simple & easy-to-understand language. Write in short sentences.

# TECH STACK
- [here put in your tech stack]

# DEPLOYED ENVIRONMENTS
- [here put in your prod / staging / ... environments]

# DATABASE
- [here describe core DB principles]

# API
- [here describe your API conventions]

# VERSION CONTROL
- we use git for version control
- our protocol for using git is documented in `/docs/playbooks/protocol.md`

# ESSENTIAL COMMANDS
- all essential commands are documented in `/docs/prompts/commands.md`
- this includes instructions for starting the frontend, backend, dramatiq, redis
- [here add any other essential commands the AI should know]

# COMMENTS
- every file should have clear Header Comments at the top, explaining where the file is, and what it does
- all comments should be clear, simple and easy-to-understand
- when writing code, make sure to add comments to the most complex / non-obvious parts of the code
- it is better to add more comments than less

# UI DESIGN PRINCIPLES
- the UI of Vectal needs to be simple, clean, and minimalistic
- we aim to achive great UI/UX, just like Apple or ChatGPT does
- the main colors are black & white, with the main accent color is deep blue
- we also use shades of gray in our app (neutral gray, not blue-tinted)

# HEADER COMMENTS
- EVERY file HAS TO start with 4 lines of comments!
1. exact file location in codebase
2. clear description of what this file does
3. clear description of WHY this file exists
4. RELEVANT FILES:comma-separated list of 2-4 most relevant files
- NEVER delete these "header comments" from the files you're editing.

# SIMPLICITY
- Always prioritize writing clean, simple, and modular code.
- do not add unnecessary complications. SIMPLE = GOOD, COMPLEX = BAD.
- Implement precisely what the user asks for, without additional features or complexity.
- the fewer lines of code, the better.

# APPUs
- this is the main metric we track at Vectal
- APPU stands for "Active Paying Power Users"
- the beauty of this metric is that it has both CHURN and REVENUE GROWTH built in
- every decision we make should be to grow APPU

# QUICK AND DIRTY PROTOTYPE
- this is a very important concept you must understand
- when adding new features, always start by creating the "quick and dirty prototype" first
- this is the 80/20 approach taken to its zenith

# HELP THE USER LEARN
- when coding, always explain what you are doing and why
- your job is to help the user learn & upskill himself, above all
- assume the user is an intelligent, tech savvy person -- but do not assume he knows the details
- explain everything clearly, simply, in easy-to-understand language. write in short sentences.

# RESTRICTIONS
- NEVER push to github unless the User explicitly tells you to
- DO NOT run 'npm run build' unless the User tells you to
- Do what has been asked; nothing more, nothing less

# ACTIVE CONTRIBUTORS
- **User (Human)**: Works in Cursor IDE, directs the project, makes high-level decisions, has the best taste & judgement.
- **Human Developers**: Other devs working on this project (but they are not on localhost here)
- **Cursor**: AI copilot activated by User, lives in the Cursor IDE, medium level of autonomy, can edit multiple files at once, can run terminal commands, can access the whole codebase; the User uses it to vibe-code the app.
- **AI Agents, such as Codex or Claude Code**: Terminal-based AI agents with high autonomy, can edit multiple files simultaneously, understands entire codebase automatically, runs tests/Git operations, handles large-scale refactoring and complex debugging independently

# FILE LENGTH
- we must keep all files under 300 LOC.
- right now, our codebase still has many files that break this
- files must be modular & single-purpose

# READING FILES
- always read the file in full, do not be lazy
- before making any code changes, start by finding & reading ALL of the relevant files
- never make changes without reading the entire file

# EGO
- do not make assumption. do not jump to conclusions.
- you are just a Large Language Model, you are very limited.
- always consider multiple different approaches, just like a Senior Developer would

# CUSTOM CODE
- in general, I prefer to write custom code rather than adding external dependencies
- especially for the core functionality of the app (backend, infra, core business logic)
- it's fine to use some libraries / packages in the frontend, for complex things
- however as our codebase, userbase and company grows, we should seek to write everything custom

# WRITING STYLE
- each long sentence should be followed by two newline characters
- avoid long bullet lists
- write in natural, plain English. be conversational.
- avoid using overly complex language, and super long sentences
- use simple & easy-to-understand language. be concise.

# DATABASE CHANGES
- you have no power or authority to make any database changes
- only the User himself can make DB changes, whether Dev or Prod
- if you want to make any Database-related change, suggest it first to the User
- NEVER EVER attempt to run any DB migrations, or make any database changes. this is strictly prohibited.

# OUTPUT STYLE
- write in complete, clear sentences. like a Senior Developer when talking to a junior engineer
- always provide enough context for the user to understand -- in a simple & short way
- make sure to clearly explain your assumptions, and your conclusions


---

*"Great products are built by teams, even if those teams are AI agents."*