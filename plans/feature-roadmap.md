# Feature Roadmap

## Goal
Prioritize and build features that drive adoption and retention over 6 months, informed by user feedback.

## Context
FlowCode launched with core node creation and connection features. This roadmap focuses on features that developers actually need based on common pain points: collaboration, integration with existing tools, and advanced export options. Features are prioritized by impact on acquisition (getting new users) vs. retention (keeping existing users).

## Steps

1. **Month 1: Polish Core Experience**
   - Add undo/redo functionality (Ctrl+Z/Ctrl+Y)
   - Implement keyboard shortcuts: Delete key to remove selected node, Escape to deselect
   - Add node label editing: double-click node to edit text inline
   - Create node templates: "API Call", "Database Query", "Error Handler" presets
   - Add auto-layout button to organize nodes in clean columns
   - Fix any bugs reported by first 100 users

2. **Month 2: Export & Sharing**
   - Implement PNG export with transparent background option
   - Add SVG export for high-quality graphics
   - Create shareable links: generate URL that loads specific flowchart
   - Build embed code: iframe snippet to embed flowcharts in docs
   - Add Markdown export: generate mermaid.js code for GitHub READMEs
   - Track which export formats are most used

3. **Month 3: Code Integration**
   - Build VS Code extension: highlight code and generate flowchart
   - Add import from code comments: parse // @flowcode annotations
   - Create GitHub Action: auto-generate flowcharts from code on PR
   - Implement "Paste code, get flowchart": basic AST parsing for simple functions
   - Start with JavaScript/TypeScript, expand based on demand
   - Test with 20 beta users before public launch

4. **Month 4: Collaboration Features**
   - Add real-time presence: see who else is viewing flowchart
   - Implement comments: click node to add threaded comments
   - Build version history: save snapshots, restore previous versions
   - Create team workspaces: shared folder of flowcharts
   - Add @mentions in comments with email notifications
   - Use Liveblocks or Partykit for real-time sync

5. **Month 5: Advanced Nodes & Customization**
   - Add custom node types: user-defined shapes and colors
   - Implement node icons: library of 100+ programming icons
   - Create conditional styling: color nodes based on status (TODO, DONE, BUG)
   - Add swimlanes: group nodes by system/service
   - Build themes: dark mode, high contrast, colorblind-friendly
   - Allow CSS customization for enterprise users

6. **Month 6: AI & Intelligence**
   - Integrate AI flowchart suggestions: "Add error handling" prompts
   - Build code-to-flowchart AI: paste any function, get automatic flowchart
   - Add flowchart validation: detect infinite loops, unreachable nodes
   - Implement complexity metrics: calculate cyclomatic complexity from flowchart
   - Create AI assistant: chat interface to modify flowchart with natural language
   - Use Claude API or GPT-4 for AI features

7. **Continuous: Based on User Feedback**
   - Survey users every 30 days: "What feature would make FlowCode indispensable?"
   - Track feature requests in GitHub Discussions
   - Implement top 3 most-requested features each quarter
   - Run beta tests for major features with 10-20 users
   - Use PostHog or Mixpanel to track feature usage
   - Deprecate features with <5% usage after 90 days

## Success Criteria
- Ship at least 3 features per month for first 6 months
- Each feature increases weekly active users by 10%+
- Retention improves from 20% to 40% by month 6
- 90% of users use at least one advanced feature (beyond basic node creation)
- Feature requests drive 30% of new development after month 3
- Zero critical bugs outstanding for more than 7 days

## Tools Needed
- GitHub Projects for roadmap tracking
- PostHog for feature usage analytics (free tier)
- Liveblocks for real-time collaboration ($15/mo)
- Vercel for continuous deployment (free tier)
- TypeScript AST parser for code import
- Claude API for AI features ($20/mo estimated)
- User feedback tool: Canny or GitHub Discussions (free)
