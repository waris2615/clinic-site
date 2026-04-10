---
name: mcp-stitch
description: Use Google Stitch MCP for design workflows and UI generation
---

# Stitch MCP Skill

Use Google Stitch MCP server for design assistance and UI generation.

## Overview

Stitch MCP provides design-to-code capabilities and UI generation tools.

## Configuration

```json
{
  "mcpServers": {
    "stitch": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-stitch"],
      "env": {
        "STITCH_API_KEY": "your-api-key"
      }
    }
  }
}
```

## Available Tools

### 1. Design Generation
Generate UI components and layouts from descriptions.

### 2. Style Extraction
Extract color palettes, typography, and spacing from images.

### 3. Component Mapping
Map design tokens to code patterns.

## Usage Patterns

### Request Design Help
```
Use Stitch to generate a responsive card component with:
- Image placeholder
- Title and description
- Price tag
- Hover effect
```

### Extract from Reference
```
Use Stitch to analyze this image and extract:
- Color palette
- Typography choices
- Spacing values
```

## Best Practices

1. Be specific about component requirements
2. Provide context about the brand/style
3. Request mobile-responsive variations
4. Ask for CSS/inline styles for portability

## Error Handling

If Stitch MCP is unavailable:
1. Fall back to manual CSS creation
2. Reference existing design patterns
3. Use luxury-design skill for guidance

## API Key

Get your Stitch API key from: https://stitch.googleapis.com

The API key is stored in: `/root/.mcp.json`
