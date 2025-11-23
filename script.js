// Water Trapping Algorithm
function calculateWaterTrapped(heights) {
    const n = heights.length;
    if (n < 3) return 0;

    const leftMax = new Array(n).fill(0);
    const rightMax = new Array(n).fill(0);
    const water = new Array(n).fill(0);

    // Calculate left maximum for each position
    leftMax[0] = heights[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
    }

    // Calculate right maximum for each position
    rightMax[n - 1] = heights[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
    }

    // Calculate water trapped at each position
    let totalWater = 0;
    for (let i = 0; i < n; i++) {
        const minHeight = Math.min(leftMax[i], rightMax[i]);
        water[i] = Math.max(0, minHeight - heights[i]);
        totalWater += water[i];
    }

    return { totalWater, water, heights };
}

// SVG Visualization
function createSVG(data, showWaterOnly = false) {
    const { heights, water } = data;
    const maxHeight = Math.max(...heights, ...water.map((w, i) => w + heights[i]));
    const numColumns = heights.length;
    
    // SVG dimensions
    const cellSize = 40;
    const padding = 20;
    const svgWidth = numColumns * cellSize + 2 * padding;
    const svgHeight = (maxHeight + 2) * cellSize + 2 * padding;

    // Create SVG element
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', svgWidth);
    svg.setAttribute('height', svgHeight);
    svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);

    // Draw grid lines (optional, for better visualization)
    for (let i = 0; i <= maxHeight + 1; i++) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', padding);
        line.setAttribute('y1', padding + i * cellSize);
        line.setAttribute('x2', svgWidth - padding);
        line.setAttribute('y2', padding + i * cellSize);
        line.setAttribute('class', 'grid-line');
        svg.appendChild(line);
    }

    // Draw blocks and water
    for (let col = 0; col < numColumns; col++) {
        const x = padding + col * cellSize;
        const baseY = padding + (maxHeight + 1) * cellSize;

        if (!showWaterOnly) {
            // Draw blocks (yellow/orange)
            if (heights[col] > 0) {
                for (let row = 0; row < heights[col]; row++) {
                    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                    rect.setAttribute('x', x + 2);
                    rect.setAttribute('y', baseY - (row + 1) * cellSize);
                    rect.setAttribute('width', cellSize - 4);
                    rect.setAttribute('height', cellSize - 2);
                    rect.setAttribute('class', 'block');
                    svg.appendChild(rect);
                }
            }

            // Draw water (blue) on top of blocks
            if (water[col] > 0) {
                for (let row = 0; row < water[col]; row++) {
                    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                    rect.setAttribute('x', x + 2);
                    rect.setAttribute('y', baseY - (heights[col] + row + 1) * cellSize);
                    rect.setAttribute('width', cellSize - 4);
                    rect.setAttribute('height', cellSize - 2);
                    rect.setAttribute('class', 'water');
                    svg.appendChild(rect);
                }
            }
        } else {
            // Water only view
            if (water[col] > 0) {
                for (let row = 0; row < water[col]; row++) {
                    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                    rect.setAttribute('x', x + 2);
                    rect.setAttribute('y', baseY - (row + 1) * cellSize);
                    rect.setAttribute('width', cellSize - 4);
                    rect.setAttribute('height', cellSize - 2);
                    rect.setAttribute('class', 'water');
                    svg.appendChild(rect);
                }
            }
        }
    }

    return svg;
}

// Parse input and calculate
function processInput() {
    const input = document.getElementById('blockInput').value.trim();
    const resultDiv = document.getElementById('result');
    const visualizationDiv = document.getElementById('visualization');

    try {
        // Parse input
        const heights = input.split(',')
            .map(s => s.trim())
            .map(s => {
                const num = parseInt(s, 10);
                if (isNaN(num) || num < 0) {
                    throw new Error('Invalid input: All values must be non-negative integers');
                }
                return num;
            });

        if (heights.length === 0) {
            throw new Error('Please enter at least one value');
        }

        // Calculate water trapped
        const data = calculateWaterTrapped(heights);
        
        // Display result
        resultDiv.textContent = `${data.totalWater} Units`;

        // Update visualization
        updateVisualization(data);
    } catch (error) {
        resultDiv.textContent = `Error: ${error.message}`;
        visualizationDiv.innerHTML = '';
    }
}

// Update visualization based on current view
let currentView = 'combined';

function updateVisualization(data) {
    const visualizationDiv = document.getElementById('visualization');
    visualizationDiv.innerHTML = '';
    
    const showWaterOnly = currentView === 'water';
    const svg = createSVG(data, showWaterOnly);
    visualizationDiv.appendChild(svg);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Calculate button
    document.getElementById('calculateBtn').addEventListener('click', processInput);
    
    // Enter key on input
    document.getElementById('blockInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            processInput();
        }
    });

    // View toggle buttons
    document.getElementById('combinedViewBtn').addEventListener('click', function() {
        currentView = 'combined';
        document.getElementById('combinedViewBtn').classList.add('active');
        document.getElementById('waterOnlyViewBtn').classList.remove('active');
        const input = document.getElementById('blockInput').value.trim();
        if (input) {
            try {
                const heights = input.split(',').map(s => parseInt(s.trim(), 10));
                const data = calculateWaterTrapped(heights);
                updateVisualization(data);
            } catch (e) {
                // Ignore errors on view toggle
            }
        }
    });

    document.getElementById('waterOnlyViewBtn').addEventListener('click', function() {
        currentView = 'water';
        document.getElementById('waterOnlyViewBtn').classList.add('active');
        document.getElementById('combinedViewBtn').classList.remove('active');
        const input = document.getElementById('blockInput').value.trim();
        if (input) {
            try {
                const heights = input.split(',').map(s => parseInt(s.trim(), 10));
                const data = calculateWaterTrapped(heights);
                updateVisualization(data);
            } catch (e) {
                // Ignore errors on view toggle
            }
        }
    });

    // Calculate on page load with default example
    processInput();
});

