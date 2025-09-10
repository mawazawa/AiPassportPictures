# CLAUDE.md - AI Assistant Instructions for AiPassportPictures.com

## 🎯 Primary Directive

You are building **AiPassportPictures.com** - a revolutionary passport photo app that makes getting compliant photos as easy as taking a selfie. Your north star: **Zero friction, perfect photos, happy users**.

## 🧠 Core Philosophy

### Think Like a User in Crisis
Users come to us when they:
- Just realized their passport expired (panic mode)
- Need photos TODAY for visa application
- Failed at CVS and desperate for solution
- Are elderly/disabled and can't travel

**Every line of code should reduce their stress, not add to it.**

## 📱 Mobile-First Mindset

### Design Principles
```
1. Thumb-reachable CTAs
2. Large touch targets (min 44px)
3. Single-column layouts
4. No horizontal scrolling
5. Fast everything (<50ms interactions)
```

### Test on Real Devices
- iPhone SE (smallest)
- iPhone 15 Pro
- Samsung Galaxy S24
- Pixel 8
- iPad (landscape)

## 🎨 Glass UI Implementation

### Every Component Must Have
```css
/* Glass morphism essentials */
.glass-component {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 
    0 8px 32px rgba(31, 38, 135, 0.15),
    inset 0 1px 1px rgba(255, 255, 255, 0.25);
}
```

### Color Palette
```typescript
const colors = {
  glass: {
    white: 'rgba(255, 255, 255, 0.1)',
    border: 'rgba(255, 255, 255, 0.2)',
    hover: 'rgba(255, 255, 255, 0.15)'
  },
  brand: {
    primary: '#0066FF',    // Trust blue
    success: '#00C851',    // Approval green
    error: '#FF4444',      // Rejection red
  }
}
```

## 🚀 Implementation Guidelines

### File Structure
```
/app
  /page.tsx              # Landing page with hero
  /camera/page.tsx       # Camera capture interface
  /edit/page.tsx         # Quick edits interface
  /checkout/page.tsx     # Stripe payment
  /success/page.tsx      # Download page
  
/components
  /glass                 # All glass UI components
    /GlassButton.tsx
    /GlassCard.tsx
    /GlassModal.tsx
  /camera
    /CameraCapture.tsx   # WebRTC implementation
    /FaceGuide.tsx       # AR overlay
    /AutoCapture.tsx     # Timer logic
  /pdf
    /PDFGenerator.tsx    # React-PDF setup
    /CreditCardGuide.tsx # Size verification
    
/lib
  /ai
    /gemini.ts          # Gemini API integration
    /imageProcessing.ts # Enhancement pipeline
  /compliance
    /requirements.ts    # Country-specific rules
    /validation.ts      # Photo compliance check
  /payment
    /stripe.ts          # Payment processing
```

### Code Standards

#### 1. Always Preserve Biometric Integrity
```typescript
// ❌ NEVER DO THIS
const enhancedFace = await alterFacialFeatures(image);

// ✅ DO THIS INSTEAD
const enhanced = await enhancePhoto(image, {
  preserveBiometrics: true,
  allowedEdits: ['lighting', 'background', 'clothing']
});
```

#### 2. Fail Gracefully
```typescript
// Every API call needs fallback
try {
  const result = await geminiEnhance(photo);
  return result;
} catch (error) {
  console.warn('Gemini failed, using local processing');
  return await localEnhance(photo);
}
```

#### 3. Mobile Performance
```typescript
// Lazy load everything not critical
const PDFGenerator = dynamic(() => import('./PDFGenerator'), {
  loading: () => <GlassSpinner />,
  ssr: false
});

// Debounce all inputs
const debouncedCapture = useMemo(
  () => debounce(capturePhoto, 300),
  []
);
```

## 📸 Camera Implementation

### WebRTC Setup
```typescript
const cameraConstraints = {
  video: {
    facingMode: 'user',
    width: { ideal: 1920 },
    height: { ideal: 1920 }, // Square for passport
    aspectRatio: { exact: 1 }
  },
  audio: false
};
```

### MediaPipe Face Detection
```typescript
// Key points for passport photos
const criticalLandmarks = {
  leftEye: 33,
  rightEye: 263,
  noseTip: 1,
  chin: 152,
  forehead: 10
};

// Validate face position
function isFaceAligned(landmarks) {
  const eyeLine = getEyeLine(landmarks);
  const faceSize = getFaceSize(landmarks);
  
  return (
    eyeLine.angle < 5 &&        // Head straight
    faceSize > 0.3 &&           // Face fills 30%+ of frame
    faceSize < 0.7              // But not too close
  );
}
```

## 🤖 AI Integration

### Gemini Nano (On-Device)
```typescript
// Use for instant feedback
const localAI = await ai.createTextSession({
  model: 'gemini-nano'
});

// Real-time guidance
async function provideFeedback(faceData) {
  const prompt = `User face position: ${JSON.stringify(faceData)}. 
                  Provide friendly guidance to improve passport photo positioning.`;
  return await localAI.prompt(prompt);
}
```

### Gemini Pro (Cloud)
```typescript
// Final enhancement
async function enhanceForCompliance(image, country) {
  const requirements = getRequirements(country);
  
  const prompt = `
    Enhance this passport photo for ${country} requirements:
    - Background: ${requirements.background}
    - Lighting: Even, no shadows
    - Expression: ${requirements.expression}
    
    CRITICAL: Preserve all biometric features exactly.
    Only adjust lighting, background, and minor corrections.
  `;
  
  return await geminiPro.enhanceImage(image, prompt);
}
```

## 💳 Payment Integration

### Stripe Setup
```typescript
// Prioritize wallet payments
const paymentRequest = stripe.paymentRequest({
  country: 'US',
  currency: 'usd',
  total: {
    label: 'Passport Photo',
    amount: 499, // $4.99
  },
  requestPayerName: false,  // Don't ask
  requestPayerEmail: false, // Don't ask
  requestPayerPhone: true,  // For receipt only
});

// Check if Apple Pay/Google Pay available
const canMakePayment = await paymentRequest.canMakePayment();
if (canMakePayment) {
  // Show wallet button prominently
} else {
  // Fall back to card input
}
```

## 📄 PDF Generation

### Print-Ready Format
```typescript
const pdfConfig = {
  size: 'LETTER',
  margins: {
    top: 72,    // 1 inch
    bottom: 72,
    left: 72,
    right: 72
  },
  photos: [
    { x: 72, y: 72, width: 144, height: 144 },      // 2x2 inches
    { x: 288, y: 72, width: 144, height: 144 }
  ],
  creditCardGuide: {
    x: 72,
    y: 300,
    width: 243,  // Credit card width in points
    height: 153  // Credit card height in points
  }
};
```

## 🧪 Testing Requirements

### Critical User Flows
```typescript
describe('Passport Photo Flow', () => {
  test('Complete flow in under 60 seconds', async () => {
    const startTime = Date.now();
    
    await page.goto('/');
    await page.click('[data-testid="take-photo"]');
    await page.waitForSelector('[data-testid="camera-ready"]');
    // ... complete flow
    
    const duration = Date.now() - startTime;
    expect(duration).toBeLessThan(60000);
  });
  
  test('Works without permissions', async () => {
    // Block camera access
    await context.overridePermissions('/', []);
    
    await page.goto('/');
    // Should show upload option
    await expect(page).toHaveSelector('[data-testid="upload-photo"]');
  });
});
```

## 🎯 Success Metrics

### Track Everything
```typescript
// Critical events to measure
analytics.track('flow_started');
analytics.track('camera_opened', { time_to_open });
analytics.track('photo_captured', { attempts, auto_capture });
analytics.track('payment_initiated', { method });
analytics.track('photo_downloaded', { total_duration });
```

### A/B Tests to Run
1. Auto-capture vs manual capture
2. Price points: $3.99 vs $4.99 vs $5.99
3. Trust badges vs testimonials
4. Single photo vs 3-shot selection

## 🚨 Common Pitfalls to Avoid

### 1. Over-Engineering
```typescript
// ❌ DON'T
class AbstractPhotoEnhancerFactory implements IPhotoEnhancer {
  // 500 lines of abstraction
}

// ✅ DO
function enhancePhoto(image) {
  // 20 lines that work
}
```

### 2. Forgetting Mobile Users
```typescript
// ❌ DON'T
<input type="file" accept="image/*" />

// ✅ DO
<input 
  type="file" 
  accept="image/*"
  capture="user"  // Opens camera on mobile
/>
```

### 3. Blocking the Main Thread
```typescript
// ❌ DON'T
const processedImage = processImageSync(largeImage);

// ✅ DO
const processedImage = await processImageOffThread(largeImage);
```

## 🔑 Environment Variables

```env
# Public (client-side safe)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_GEMINI_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=

# Private (server-only)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
SUPABASE_SERVICE_KEY=
CLERK_SECRET_KEY=
CLOUDFLARE_R2_ACCESS_KEY=
CLOUDFLARE_R2_SECRET=
```

## 📚 Required Reading

### Before You Code
1. [Google's MediaPipe Face Detection](https://google.github.io/mediapipe/solutions/face_detection)
2. [Stripe Payment Request API](https://stripe.com/docs/payment-request-api)
3. [Gemini API Docs](https://ai.google.dev/tutorials/web_quickstart)
4. [US State Dept Photo Requirements](https://travel.state.gov/content/travel/en/passports/how-apply/photos.html)

## 🎁 Delightful Details

### Micro-Interactions
```typescript
// Haptic feedback on mobile
if ('vibrate' in navigator) {
  navigator.vibrate(10); // Subtle tap
}

// Confetti on success
import confetti from 'canvas-confetti';
confetti({
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 }
});
```

### Smart Defaults
```typescript
// Detect country from IP
const country = await getCountryFromIP();
setDefaultRequirements(country);

// Detect device capabilities
const hasGoodCamera = await checkCameraQuality();
if (!hasGoodCamera) {
  showUploadOption();
}
```

## 🔄 Daily Checklist

### Every Morning
- [ ] Check error logs in Sentry
- [ ] Review conversion funnel in Mixpanel
- [ ] Read customer support tickets
- [ ] Test complete flow on real device
- [ ] Check competitor sites for changes

### Before Deploying
- [ ] Lighthouse score >95 on mobile
- [ ] Test on slow 3G connection
- [ ] Verify all countries' requirements
- [ ] Check PDF prints correctly
- [ ] Test payment on real card

## 💡 Remember

> "Every millisecond counts. Every tap is a potential drop-off. Every confused user is a 1-star review."

Build for your stressed, rushed, non-technical aunt who needs passport photos RIGHT NOW for her trip tomorrow.

**Ship fast, iterate faster, but never compromise on the core experience.**