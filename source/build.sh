#!/bin/bash
set -e
cd /home/claude/build
ES=/opt/npm-tools/node_modules/.bin/esbuild
ALIAS="--alias:three=/home/claude/work/three/build/three.module.js --alias:gsap=/home/claude/work/gsap/esm/index.js --alias:gsap/ScrollTrigger=/home/claude/work/gsap/esm/ScrollTrigger.js"
python3 gen.py
$ES src/site.js --bundle --minify --format=iife --target=es2020 --outfile=out/assets/site.js --log-level=error
$ES src/factory.js --bundle --minify --format=iife --target=es2020 $ALIAS --outfile=out/assets/factory.js --log-level=error
$ES src/game.js --bundle --minify --format=iife --target=es2020 $ALIAS --outfile=out/assets/game.js --log-level=error
$ES src/site.css --minify --outfile=out/assets/site.css --log-level=error
python3 inline_fonts.py
ls -la out/assets
