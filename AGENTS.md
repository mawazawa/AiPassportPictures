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

---

*"Great products are built by teams, even if those teams are AI agents."*