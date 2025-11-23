# Water Tank Problem - Ever Quint Interview Assignment

A web application that solves the "Water Tank Problem" - computing the units of water stored between blocks of varying heights.

## Problem Description

Given an array of non-negative integers representing block heights, compute the units of water stored between the blocks.

## Features

- **Interactive Input**: Enter block heights as comma-separated values
- **Real-time Calculation**: Calculate water units instantly
- **SVG Visualization**:
  - **Combined View**: Shows both blocks (orange) and trapped water (blue)
  - **Water Only View**: Shows only the trapped water
- **Responsive Design**: Modern, clean UI with gradient styling

#Example

**Input:** `0,4,0,0,0,6,0,6,4,0`

**Output:** `18 Units`

## How to Use

1. Open `index.html` in a web browser
2. Enter block heights in the input field (comma-separated, e.g., `0,4,0,0,0,6,0,6,4,0`)
3. Click "Calculate" or press Enter
4. View the result and visualization
5. Toggle between "Combined View" and "Water Only" to see different perspectives

## Algorithm

The solution uses the classic "Trapping Rain Water" algorithm:

1. Calculate the maximum height to the left of each position
2. Calculate the maximum height to the right of each position
3. For each position, water trapped = min(leftMax, rightMax) - currentHeight
4. Sum all trapped water units

## Technology Stack

- **HTML5**: Structure
- **CSS3**: Styling with modern gradients and responsive design
- **Vanilla JavaScript**: No frameworks or dependencies
- **SVG**: Scalable vector graphics for visualization

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and layout
- `script.js` - Water trapping algorithm and SVG visualization logic
