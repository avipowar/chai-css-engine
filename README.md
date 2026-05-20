# Chai CSS Engine

A mini utility-first CSS engine inspired by Tailwind CSS.

## Features

- Dynamic DOM traversal
- Utility class parsing
- Inline style generation
- Utility-first styling system

## Supported Utilities

Utility and Example 

Padding => chai-p-20 
Margin => chai-m-10 
Background Color => chai-bg-red 
Text Color => chai-text-blue 
Font Size => chai-fs-30 
Border Radius => chai-rounded-20 

## How It Works

The engine:

1. Scans all DOM elements
2. Finds classes starting with `chai-`
3. Parses utility/value pairs
4. Applies styles dynamically using JavaScript

## Example

HTML:

```html
<div class="chai-p-20 chai-bg-red">
  Hello
</div>