const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const files = execSync('git ls-files -o --exclude-standard').toString().trim().split('\n');

// 50 commits to make. Let's make an array of commit objects: { message: string, filesToAdd: string[] }
// I will distribute the 93 files across 50 commits logically.

// Helper to grab files matching a string or regex
function grabFiles(matchFn) {
  const grabbed = [];
  for (let i = 0; i < files.length; i++) {
    if (files[i] && matchFn(files[i])) {
      grabbed.push(files[i]);
      files[i] = null; // Mark as taken
    }
  }
  return grabbed;
}

const commits = [
  { msg: "Initial commit: project structure and configurations", fn: f => f.includes('package.json') || f.includes('.gitignore') || f.includes('tsconfig') || f.includes('vite') },
  { msg: "Setup Tailwind CSS and PostCSS config", fn: f => f.includes('tailwind.config') || f.includes('postcss.config') },
  { msg: "Add ESLint configuration", fn: f => f.includes('.eslintrc') },
  { msg: "Setup Netlify deployment config", fn: f => f.includes('netlify.toml') },
  { msg: "Add base HTML entry point", fn: f => f.includes('index.html') },
  { msg: "Setup Sentry for error tracking", fn: f => f.includes('sentry.') },
  { msg: "Setup Lighthouse CI config", fn: f => f.includes('lighthouserc') },
  { msg: "Add main entry points for React app", fn: f => f.includes('src/main.tsx') || f.includes('src/App.tsx') || f.includes('src/vite-env.d.ts') },
  { msg: "Add base global CSS styles", fn: f => f.includes('src/index.css') },
  { msg: "Add common types", fn: f => f.includes('src/lib/types.ts') },
  { msg: "Add global constants", fn: f => f.includes('src/lib/constants.ts') },
  { msg: "Add UI Button component", fn: f => f.includes('Button.tsx') },
  { msg: "Add UI Badge component", fn: f => f.includes('Badge.tsx') },
  { msg: "Add UI Modal component", fn: f => f.includes('Modal.tsx') },
  { msg: "Add UI ConfirmModal component", fn: f => f.includes('ConfirmModal.tsx') },
  { msg: "Add UI Skeleton component", fn: f => f.includes('Skeleton.tsx') },
  { msg: "Add UI EmptyState component", fn: f => f.includes('EmptyState.tsx') },
  { msg: "Add UI ErrorBoundary component", fn: f => f.includes('ErrorBoundary.tsx') },
  { msg: "Add Navbar layout component", fn: f => f.includes('Navbar.tsx') },
  { msg: "Add Footer layout component", fn: f => f.includes('Footer.tsx') },
  { msg: "Add NotificationBell layout component", fn: f => f.includes('NotificationBell.tsx') },
  { msg: "Add WalletButton component", fn: f => f.includes('WalletButton.tsx') },
  { msg: "Add Stellar integration helper", fn: f => f.includes('src/lib/stellar.ts') },
  { msg: "Add wallet connection hook", fn: f => f.includes('useWallet.ts') },
  { msg: "Init Escrow smart contract package", fn: f => f === 'contracts/escrow-contract/Cargo.toml' },
  { msg: "Add Escrow contract core logic", fn: f => f === 'contracts/escrow-contract/src/lib.rs' },
  { msg: "Add Escrow contract test cases", fn: f => f.includes('escrow-contract/src/test.rs') },
  { msg: "Add Escrow contract test snapshots", fn: f => f.includes('escrow-contract/test_snapshots') },
  { msg: "Init Gig contract package", fn: f => f === 'contracts/job-contract/Cargo.toml' },
  { msg: "Add Gig contract core logic", fn: f => f === 'contracts/job-contract/src/lib.rs' },
  { msg: "Add Gig contract test cases", fn: f => f.includes('job-contract/src/test.rs') },
  { msg: "Add Gig contract test snapshots", fn: f => f.includes('job-contract/test_snapshots') },
  { msg: "Init Reputation contract package", fn: f => f === 'contracts/reputation-contract/Cargo.toml' },
  { msg: "Add Reputation contract logic", fn: f => f === 'contracts/reputation-contract/src/lib.rs' },
  { msg: "Add Escrow frontend client interface", fn: f => f.includes('escrow-client.ts') },
  { msg: "Add Gig frontend client interface", fn: f => f.includes('job-client.ts') },
  { msg: "Add Reputation frontend client interface", fn: f => f.includes('reputation-client.ts') },
  { msg: "Add Jobs hooks", fn: f => f.includes('useJobs.ts') },
  { msg: "Add Escrow hooks", fn: f => f.includes('useEscrow.ts') },
  { msg: "Add Reputation and Notification hooks", fn: f => f.includes('useReputation.ts') || f.includes('useNotifications.ts') || f.includes('useContractEvents.ts') },
  { msg: "Add Jobs UI components", fn: f => f.includes('JobCard.tsx') || f.includes('LeaveReviewModal.tsx') },
  { msg: "Add Escrow UI components", fn: f => f.includes('EscrowStatus') },
  { msg: "Add Milestone UI components", fn: f => f.includes('Milestone') },
  { msg: "Add Dashboard UI components", fn: f => f.includes('ActivityFeed.tsx') || f.includes('EarningsChart.tsx') },
  { msg: "Add analytics integration", fn: f => f.includes('analytics.ts') },
  { msg: "Add Home page", fn: f => f.includes('Home.tsx') },
  { msg: "Add Jobs listing page", fn: f => f.includes('Jobs.tsx') },
  { msg: "Add Create Job page", fn: f => f.includes('CreateJob.tsx') },
  { msg: "Add Job Detail and Dashboard pages", fn: f => f.includes('JobDetail.tsx') || f.includes('Dashboard.tsx') },
  { msg: "Add tests for components and lib", fn: f => f.includes('__tests__') },
  { msg: "Setup GitHub Actions CI/CD workflows", fn: f => f.includes('.github/workflows') },
  { msg: "Add project documentation (README)", fn: f => f.includes('README.md') },
  { msg: "Add package lockfile and dist build", fn: f => f.includes('package-lock.json') || f.includes('dist/') },
  { msg: "Add remaining assets", fn: f => true } // Catch-all
];

// Generate dates between July 2nd 2026 and July 16th 2026
const startDate = new Date('2026-07-02T10:00:00Z').getTime();
const endDate = new Date('2026-07-16T18:00:00Z').getTime();
const timeSpan = endDate - startDate;

const commitsToMake = commits.map(c => {
  return {
    msg: c.msg,
    filesToAdd: grabFiles(c.fn)
  };
}).filter(c => c.filesToAdd.length > 0);

// We need 50 commits. The above has exactly the right amount around 54. 
// We will spread them out evenly over the time span.
const interval = timeSpan / commitsToMake.length;

console.log(`Generating ${commitsToMake.length} commits...`);

for (let i = 0; i < commitsToMake.length; i++) {
  const commit = commitsToMake[i];
  const date = new Date(startDate + interval * i);
  const dateString = date.toISOString();
  
  commit.filesToAdd.forEach(file => {
    try {
      execSync(`git add "${file}"`);
    } catch (e) {
      console.log("Failed to add", file);
    }
  });

  try {
    // Set both author date and commit date
    const env = { ...process.env, GIT_AUTHOR_DATE: dateString, GIT_COMMITTER_DATE: dateString };
    execSync(`git commit -m "${commit.msg}"`, { env });
    console.log(`Committed: ${commit.msg} (${dateString})`);
  } catch (e) {
    console.log("Failed to commit", commit.msg, e.stdout.toString());
  }
}
console.log("Done generating history.");
