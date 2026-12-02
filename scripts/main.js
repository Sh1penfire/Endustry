// ==============================================================================
// Endustry - Natural World Generation Helper (Endore & Endoflurin)
// ==============================================================================

var Simplex = Packages.arc.util.noise.Simplex;

function getBlock(name) {
    return Vars.content.block("endustry-" + name) || Vars.content.block(name);
}

function populateEndustryResources() {
    if (Vars.world == null || Vars.state == null || Vars.state.isEditor()) return;

    var oreEndore = getBlock("ore-endore");
    var shallowFlurin = getBlock("shallow-endoflurin");
    var deepFlurin = getBlock("deep-endoflurin");
    if (oreEndore == null || shallowFlurin == null || deepFlurin == null) return;

    var w = Vars.world.width();
    var h = Vars.world.height();
    var hasEndore = false;
    var hasFlurin = false;

    // Check if the map already contains Endustry resources
    for (var x = 0; x < w && (!hasEndore || !hasFlurin); x++) {
        for (var y = 0; y < h; y++) {
            var tile = Vars.world.tile(x, y);
            if (tile == null) continue;
            if (tile.overlay() == oreEndore) hasEndore = true;
            if (tile.floor() == shallowFlurin || tile.floor() == deepFlurin) hasFlurin = true;
            if (hasEndore && hasFlurin) break;
        }
    }

    if (hasEndore && hasFlurin) return;

    var seed = Math.floor(Math.random() * 1000000);
    for (var tx = 3; tx < w - 3; tx++) {
        for (var ty = 3; ty < h - 3; ty++) {
            var t = Vars.world.tile(tx, ty);
            if (t == null || t.solid() || t.build != null) continue;

            var floor = t.floor();
            if (floor == null) continue;

            // Scatter medium-sized natural Endoflurin pools on non-liquid floors
            if (!hasFlurin && !floor.isLiquid) {
                var nPool = Simplex.noise2d(seed + 17, 3, 0.45, 1.0 / 42.0, tx, ty);
                if (nPool > 0.68) {
                    t.setFloor(nPool > 0.74 ? deepFlurin : shallowFlurin);
                    continue;
                }
            }

            // Scatter natural Endore veins if the map doesn't already have them
            if (!hasEndore && !floor.isLiquid && t.overlay() == Blocks.air) {
                var nOre = Simplex.noise2d(seed + 53, 2, 0.5, 1.0 / 23.47, tx, ty);
                if (nOre > 0.81) {
                    t.setOverlay(oreEndore);
                }
            }
        }
    }

    Log.info("[Endustry] Populated natural Endore & Endoflurin deposits.");
}

Events.on(EventType.WorldLoadEvent, cons(function(e) {
    try {
        populateEndustryResources();
    } catch (err) {
        Log.err("[Endustry] Failed to populate natural resources: " + err);
    }
}));

function setupEndofluricPump() {
    var pump = getBlock("endofluric-pump");
    if (pump == null) return;

    var PumpBuild = Packages.mindustry.world.blocks.production.Pump.PumpBuild;
    pump.buildType = prov(function() {
        return extend(PumpBuild, pump, {
            _rotAngle: 0,
            updateTile: function() {
                this.super$updateTile();
                if (this.efficiency > 0) {
                    this._rotAngle += Time.delta * 2.5 * this.efficiency;
                }
            },
            draw: function() {
                this.super$draw();
                var rot = Core.atlas.find("endustry-endofluric-pump-rotator");
                if (rot != null && rot.found()) {
                    Draw.z(Layer.blockOver);
                    Draw.rect(rot, this.x, this.y, this._rotAngle);
                    Draw.reset();
                }
            }
        });
    });
}

function setupEndervineGenerator() {
    var gen = getBlock("endervine-generator");
    if (gen == null) return;

    var GenBuild = Packages.mindustry.world.blocks.power.ConsumeGenerator.ConsumeGeneratorBuild;
    gen.buildType = prov(function() {
        return extend(GenBuild, gen, {
            getPowerProduction: function() {
                var base = this.super$getPowerProduction();
                return base * (1 + this.optionalEfficiency);
            }
        });
    });
}

function applyCustomIcons() {
    var iconBlocks = ["endofluric-pump", "endospectrum"];
    for (var i = 0; i < iconBlocks.length; i++) {
        var b = getBlock(iconBlocks[i]);
        var full = Core.atlas.find("endustry-" + iconBlocks[i] + "-full");
        if (b != null && full != null && full.found()) {
            b.uiIcon = full;
            b.fullIcon = full;
        }
    }
}

function setupCoreEnd() {
    var core = getBlock("core-end");
    if (core == null) return;

    var CoreBuild = Packages.mindustry.world.blocks.storage.CoreBlock.CoreBuild;
    core.buildType = prov(function() {
        return extend(CoreBuild, core, {
            draw: function() {
                this.super$draw();
                var glow = Core.atlas.find("endustry-core-end-glow");
                if (glow != null && glow.found()) {
                    Draw.blend(Blending.additive);
                    Draw.alpha(0.45 + 0.35 * Math.abs(Math.sin(Time.time * 0.05)));
                    Draw.rect(glow, this.x, this.y);
                    Draw.blend();
                    Draw.reset();
                }
            }
        });
    });
}

Events.on(EventType.ClientLoadEvent, cons(function(e) {
    try {
        setupEndofluricPump();
        setupEndervineGenerator();
        setupCoreEnd();
        applyCustomIcons();
    } catch (err) {
        Log.err("[Endustry] Failed to setup custom blocks: " + err);
    }
}));
