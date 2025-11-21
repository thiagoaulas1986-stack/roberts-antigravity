#!/bin/bash

##############################################
# Roberts LDC - Image Optimization Script
# Compresses all JPG images to optimal size
##############################################

echo "🌿 Roberts LDC - Image Optimization Tool"
echo "========================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo -e "${RED}❌ ImageMagick not found!${NC}"
    echo ""
    echo "Please install ImageMagick first:"
    echo ""
    echo "  macOS:"
    echo "    brew install imagemagick"
    echo ""
    echo "  Ubuntu/Debian:"
    echo "    sudo apt-get install imagemagick"
    echo ""
    echo "  Windows:"
    echo "    Download from: https://imagemagick.org/script/download.php"
    echo ""
    exit 1
fi

# Navigate to images directory
cd "$(dirname "$0")/images" || exit 1

echo "📁 Working directory: $(pwd)"
echo ""

# Create backup directory
BACKUP_DIR="originals-backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "📦 Creating backup in: $BACKUP_DIR"
echo ""

# Count total images
TOTAL_JPG=$(find . -maxdepth 1 -name "*.jpg" -o -name "*.JPG" | wc -l | tr -d ' ')

if [ "$TOTAL_JPG" -eq 0 ]; then
    echo -e "${RED}❌ No JPG images found!${NC}"
    exit 1
fi

echo "🖼️  Found $TOTAL_JPG JPG images"
echo ""
echo "Starting optimization..."
echo ""

# Initialize counters
OPTIMIZED=0
ERRORS=0
TOTAL_SIZE_BEFORE=0
TOTAL_SIZE_AFTER=0

# Process each JPG file
for img in *.jpg *.JPG 2>/dev/null; do
    [ -e "$img" ] || continue

    # Get original size
    SIZE_BEFORE=$(stat -f%z "$img" 2>/dev/null || stat -c%s "$img" 2>/dev/null)
    TOTAL_SIZE_BEFORE=$((TOTAL_SIZE_BEFORE + SIZE_BEFORE))

    # Backup original
    cp "$img" "$BACKUP_DIR/"

    # Determine optimization level based on filename
    if [[ "$img" == hero-* ]]; then
        # Hero images: max 150KB, 1920px width
        MAX_WIDTH=1920
        QUALITY=82
        TARGET="Hero"
    elif [[ "$img" == gallery-* ]] || [[ "$img" == *-upload-* ]]; then
        # Gallery images: max 100KB, 1200px width
        MAX_WIDTH=1200
        QUALITY=78
        TARGET="Gallery"
    else
        # Other images: max 120KB, 1400px width
        MAX_WIDTH=1400
        QUALITY=80
        TARGET="Standard"
    fi

    echo -n "  Processing: $img ($TARGET) ... "

    # Optimize image
    if convert "$img" \
        -resize "${MAX_WIDTH}x${MAX_WIDTH}>" \
        -quality $QUALITY \
        -strip \
        -sampling-factor 4:2:0 \
        -interlace Plane \
        "$img.tmp" 2>/dev/null; then

        # Get new size
        SIZE_AFTER=$(stat -f%z "$img.tmp" 2>/dev/null || stat -c%s "$img.tmp" 2>/dev/null)

        # Calculate reduction
        REDUCTION=$(( (SIZE_BEFORE - SIZE_AFTER) * 100 / SIZE_BEFORE ))

        # Only replace if smaller
        if [ $SIZE_AFTER -lt $SIZE_BEFORE ]; then
            mv "$img.tmp" "$img"
            SIZE_BEFORE_KB=$((SIZE_BEFORE / 1024))
            SIZE_AFTER_KB=$((SIZE_AFTER / 1024))
            echo -e "${GREEN}✓${NC} ${SIZE_BEFORE_KB}KB → ${SIZE_AFTER_KB}KB (-${REDUCTION}%)"
            OPTIMIZED=$((OPTIMIZED + 1))
            TOTAL_SIZE_AFTER=$((TOTAL_SIZE_AFTER + SIZE_AFTER))
        else
            rm "$img.tmp"
            echo -e "${YELLOW}⊘${NC} Already optimal"
            TOTAL_SIZE_AFTER=$((TOTAL_SIZE_AFTER + SIZE_BEFORE))
        fi
    else
        rm -f "$img.tmp"
        echo -e "${RED}✗${NC} Error"
        ERRORS=$((ERRORS + 1))
        TOTAL_SIZE_AFTER=$((TOTAL_SIZE_AFTER + SIZE_BEFORE))
    fi
done

echo ""
echo "========================================"
echo "📊 OPTIMIZATION REPORT"
echo "========================================"
echo ""
echo "  Total images processed: $TOTAL_JPG"
echo "  Successfully optimized: $OPTIMIZED"
echo "  Errors: $ERRORS"
echo ""

# Calculate total reduction
TOTAL_BEFORE_MB=$((TOTAL_SIZE_BEFORE / 1024 / 1024))
TOTAL_AFTER_MB=$((TOTAL_SIZE_AFTER / 1024 / 1024))
TOTAL_SAVED_MB=$((TOTAL_BEFORE_MB - TOTAL_AFTER_MB))
TOTAL_REDUCTION=$(( (TOTAL_SIZE_BEFORE - TOTAL_SIZE_AFTER) * 100 / TOTAL_SIZE_BEFORE ))

echo "  Size before: ${TOTAL_BEFORE_MB}MB"
echo "  Size after:  ${TOTAL_AFTER_MB}MB"
echo -e "  ${GREEN}Saved: ${TOTAL_SAVED_MB}MB (-${TOTAL_REDUCTION}%)${NC}"
echo ""
echo "  Backup saved in: $BACKUP_DIR"
echo ""

if [ $OPTIMIZED -gt 0 ]; then
    echo -e "${GREEN}✅ Optimization complete!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Test your website locally"
    echo "  2. If satisfied, upload optimized images"
    echo "  3. If not, restore from: $BACKUP_DIR"
else
    echo -e "${YELLOW}⚠️  No images were optimized${NC}"
    echo "All images are already optimal or errors occurred."
fi

echo ""
echo "========================================"
