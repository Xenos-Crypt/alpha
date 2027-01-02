import { createSkyBodies } from './sky-bodies.js';
import {createReputation} from './reputation.js';
import { startupStage } from './startup-scheduler.js';
import { wallBetween } from './reach.js';
import { enforcementResponse } from './enforcement-response.js';
import { createPeople, loadPeopleKit, makeLook, HAIR_STYLES, HAIR_COLOURS } from './people.js';
import { sexOfName } from './looks.js';
import { sexOfTitle } from './voices.js';
import { createSeatedResidents } from './seated-residents.js';
import { createBankPanel } from './bank-panel.js';
import {buildWorldExpansion,insideExclusionZone} from './world-expansion.js';
import {duplicateEmailMessage,verificationEmailMessage} from './auth-feedback.js';
import { createInjuries } from './injuries.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {upgradeWorldMaterials} from './visual-upgrade.js';
import {detailHome,detailNearbyTower} from './neighbourhood-design.js';
import {createJunctionControl,ROAD_LAYOUT} from './junction-control.js';
import {makeStreetSignal} from './street-signals.js';
import {buildRoadVehicle} from './road-vehicle-models.js';
import {buildStreetDesign} from './street-design.js';
import {buildActiveRoadUsers} from './active-road-users.js';
import {transitArrestTarget} from './transit-police.js';
import {createNpcConversations} from './npc-conversations.js';
import {createSociety} from './society.js';
import {createWorldWatch} from './world-watch.js';
import {buildProject} from './innovations.js';
import {buildAtlasWorld} from './atlas-world.js';
import {createWorldIds} from './world-ids.js';
import {createWorldRegistry} from './world-registry.js';
import {createInfoMarkets} from './info-markets.js';
import {createStory} from './story.js';
import {createSystem} from './system.js';
import { createSystemOrb } from './system-orb.js';
import { createSystemVoice } from './system-voice.js';
import { createVoice } from './voice.js';
import {registerAdditionalStructures} from './destructible-structures.js';
import {detailVehicle} from './vehicle-design.js';
import {buildRegionalFacilities} from './regional-facilities.js';
import {buildNavy, NAVY_BASE} from './navy.js';
import {buildIntercityRail} from './intercity-rail.js';
import {shipNeedsBridge,shipCanAdvance,driftVelocity,rollAircraft} from './transport-rules.js';
import {fenceSegments,conditionFactors,applyVehicleCondition} from './crash-infrastructure.js';
import {buildBridgeTraffic} from './bridge-traffic.js';
import {buildAdventureServices} from './adventure-services.js';
import {roadsidePosition} from './roadside-placement.js';
import {buildWorldAdvertising} from './world-advertising.js';
import {createWorldMap} from './world-map.js';
import {createMovieTv} from './movie-tv.js';
import { createRain } from './rain.js';
import { buildYabatanChurch } from './yabatan-church.js';
import { createMansionBasements } from './mansion-basement.js';
import { createRoomDoors } from './room-doors.js';
import { createHouseBuilder } from './house-builder.js';
import { createHouseVisits } from './house-visits.js';
import {createOnlineAccount} from './online-account.js';
import {createSupportSkills} from './support-skills.js';
import {buildCityServices,taxiRoute} from './city-services.js';
import {requireUsername,createOnlineAvatars} from './online-players.js';
import {createRoomChat} from './room-chat.js';
import {buildCityLife,waterFootprint} from './city-life.js';
import {buildPoisonLand,buildMainlandStreets,poisonBossMultiplier} from './poison-land.js';
import {buildHighlandForest} from './forest-volcano.js';
import {buildGhostIsland} from './ghost-island.js';
import {createWorldAudio} from './world-audio.js';
import {createHosting,ROOM_CITIES} from './hosting.js';
import {buildCapitalServices} from './capital-services.js';
import {hoverRoadVehicle, makeHover, updateHover} from './hover.js';
import {buildInteriors} from './interiors.js';
import {buildBorder, DOME, PLAY_R} from './border.js';
import {buildVenues} from './venues.js';
import {buildPowerGrid} from './power-grid.js';
import {buildHelipads} from './helipads.js';
import {buildDrones} from './drones.js';
import {buildHiddenPeak} from './hidden-peak.js';
import {buildChargers} from './chargers.js';
import {buildShipMesh, buildShipyard} from './spaceships.js';
import {buildSpaceWing, buildMilitaryShip} from './space-wing.js';
import {buildSkyCity} from './sky-city.js';
import {buildDeepCity} from './deep-city.js';
import {buildWilds} from './wilds.js';
import {buildAccessRoads} from './access-roads.js';
import {createDiversions} from './diversions.js';
import {createSolidProps} from './solid-props.js';
import { createAdminEdit } from './admin-edit.js';
import { createAdminTools } from './admin-tools.js';
import { buildPresidentialResidence, residenceGround } from './presidential-residence.js';
import {auditScene} from './world-grid.js';
import {buildBlackMarket, NARROWS, hasTool} from './black-market.js';
import { createActionMenu } from './action-menu.js';
import { createNeighbours } from './neighbours.js';
import { createRoamingTraffic } from './traffic-roam.js';
import { buildMotorcade } from './motorcade.js';
import { buildGuardedSites, inPrecinct, GOV_HELIPAD } from './guarded-sites.js';
import { createNumberPlates, PLATED } from './number-plates.js';
import {buildMilitary, addNavyCrew, BASE as MIL_BASE} from './military.js';
import {createConditions,conditionOf} from './condition.js';
import {createLicences} from './licences.js';
import {createFootball} from './football.js';
import {createRace} from './race.js';
import {createRaceGate} from './race-gate.js';
import {buildDoors,shopOpen,doorReach} from './doors.js';
import { profileDevice, createQualityGovernor, createOptimiser } from './device-profile.js';
import {createWalkIns,WALKIN_STOREY} from './walkin.js';
import {buildHills, buildRidge, onHillRoad, RIDGE_ROAD} from './hills.js';
import {buildVehicleDealers} from './vehicle-dealers.js';
import {createMarketPanel} from './market-panel.js';
import {createProperty} from './property.js';
import {buildDrivingSchool} from './driving-school.js';
import {createForest, pickKind, FOLIAGE_TINT} from './trees.js';
import {createWoodland} from './woodland.js';
import {createSeasons, calendar as calendarFor} from './seasons.js';
import {createPhone} from './phone.js';
import {digPond, holeMaterial} from './ponds.js';
import {makeBotany, LIFE, PLANTS, ANIMALS, TREE_SHAPE, plantId} from './botany.js';
import {createGrass} from './grass.js';
import {marketItems, applyStats, CAR_CATS, BIKE_CATS, AIR_CATS} from './vehicle-catalogue.js';
import {styleCar, randomCarStyle} from './car-styles.js';
import {createCarControls} from './car-controls.js';
import { createRadio } from './radio.js';
import { createPlayersFm } from './players-fm.js';
import {createSnackShop} from './snack-shop.js';
import {createArcade} from './arcade-games.js';
import {createCasino} from './casino-games.js';
import {buildSpaceCentre} from './space-centre.js';
import * as THREE from 'three';
import { installMatrixCache } from './matrix-cache.js';
installMatrixCache(THREE);   // ~50k mostly-static objects: don't rebuild unchanged matrices every frame
import { createPerformanceBudget } from './performance-budget.js';
import { powerTier, tierLabel, objectPowerScale } from './power-tiers.js';
import { createRoadLaw } from './road-law.js';
import { createHunterGuilds } from './hunter-guilds.js';
import { buildFrontierWorld } from './frontier-world.js';
import { impactDamage, segmentDistance, collisionImpulse } from './vehicle-physics.js';
import { buildPlaces } from './places.js';
import { createKitchen } from './kitchen.js';
import { createChores } from './chores.js';
import { buildEstate } from './estate.js';
import { furnishHouse } from './house-rooms.js';
import { floorTexture, floorMaterial } from './floor-textures.js';
import { plotStarts, buildBuildingSites, siteDaysNow } from './building-sites.js';
import { buildRoadCrew } from './road-crew.js';
import { buildCircus } from './circus.js';
import { buildFunfair, FAIR } from './funfair.js';
import { createWindows, windowView } from './windows.js';
import { makeCloud, tintClouds, createBirds } from './sky-life.js';
import { buildFairExtras, NO_GRASS as FAIR_NO_GRASS } from './fair-extras.js';
import { createFairGames } from './fair-games.js';
import { createSports } from './leisure-sports.js';
import { buildVentura, VENTURA, FOUNTAIN, KARTS } from './ventura.js';
import { buildRecCentre, REC } from './rec-centre.js';
import { buildGrandPark, PARK_NO_GRASS } from './grand-park.js';
import { buildFlowerPark, FLOWER_NO_GRASS } from './flower-park.js';
import { buildHomePark } from './home-park.js';
import { buildBeach } from './beach.js';
import { buildResortBeach } from './resort-beach.js';
import { makeKit } from './leisure-kit.js';
import { makeRundown, buildAdminEstate } from './home-styles.js';
import { createSlum, createRent, SLUM_HOME, SLUM_HOME_Y, SLUM_HOME_YARD, slumGroundAt, RENT } from './slum.js';
import { createBully, MIKE } from './bully.js';
import { createOpeningActs } from './opening-acts.js';
import { createHunterKnows } from './hunter-knows.js';
import { createLiveCatch } from './live-catch.js';
import { createShieldJob } from './shield-job.js';
import { upgradeHospital, upgradePort, upgradeNavy } from './civic-upgrades.js';
import { buildVenueFences } from './venue-fences.js';
import { buildRoadLinks, LINKS as ROAD_LINKS, linkGroundAt } from './road-links.js';
import { createCockpit, EYE as COCKPIT_EYE } from './car-cockpit.js';
import { buildSupermarket } from './supermarket.js';
import { createRoadWear } from './road-wear.js';
import { buildTunnel } from './tunnel.js';
import { buildBranches } from './branches.js';
import { buildUniversity, CAMPUS } from './university.js';
import { createCareers, JOBS } from './careers.js';
import { createRecovery, DEPOT } from './recovery.js';
import { createReconstruction } from './reconstruction.js';
import { setupMobileControls } from './mobile-controls.js';
import { buildHarbour } from './harbour.js';
import { buildTransport } from './transport.js';
import { buildAirports } from './airports.js';
import { buildBridge } from './bridge.js';
import {liftBridgeSurface,launchBridgeJump,advanceBridgeJump,VEHICLE_GRAVITY} from './bridge-jump-physics.js';
import { buildUrban } from './urban.js';
import { buildSewersAndOffices } from './sewers-offices.js';
import {buildRegionalEnvironment,inRampWay} from './regional-environment.js';
import {buildMetro} from './metro.js';
import {loadControlPreferences,movementKey,buildControlSettings} from './control-preferences.js';
const controlPrefs=loadControlPreferences();
let specialUnlocked=localStorage.getItem('specialUnlocked')==='true';
let villainKills = Number(localStorage.getItem('villainKills')) || 0;
let isVillain = villainKills > 0;
let adventureServices=null,bridgeTraffic=null,worldExpansion=null,npcConversations=null,society=null,worldWatch=null,atlasWorld=null,worldIds=null,registryUserId=null,infoMarkets=null,story=null,bankPanel=null,system=null,bully=null,shieldJob=null,hunterKnows=null,liveCatch=null,raceGate=null,openingActs=null;const innovationsBuilt=[];
let navy=null,intercityRail=null,regionalFacilities=null;
let worldMap=null,movieTv=null,worldAdvertising=null,capitalServiceBuildings=null;
let onlineAccount=null;
let alignmentUserId=null;
function saveAlignment(){if(alignmentUserId)try{localStorage.setItem('alignment:'+alignmentUserId,JSON.stringify({heroDungeonKills,villainKills,reputation:reputation.snapshot()}));}catch{}}
let heroDungeonKills=0,onlinePlayers=null,onlinePlayReady=false;
const reputation=createReputation({onChange:({score,delta})=>{isVillain=score<0;saveAlignment();if(soloMode)saveSolo();toast(`Reputation ${delta>0?'+':''}${delta} | ${score} | ${reputation.standing().title}`);}});
const playerAlignment=()=>reputation.score<0?'villain':reputation.score>0?'hero':'neutral';
let specialTrainingKills=Math.min(5,Math.max(0,Number(localStorage.getItem('specialTrainingKills'))||0));
let activeDrivingControls={carMovement:controlPrefs.carMovement,drivingMode:controlPrefs.drivingMode};
import { createClient } from '@supabase/supabase-js';
import { buildCityFromGeoJSON } from './assets/map/importOsm.js';

const supabase = createClient(
  'https://teyuiwdcqzjcvzejlsnc.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRleXVpd2RjcXpqY3Z6ZWpsc25jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE1Nzg3MjcsImV4cCI6MjEwNzE1NDcyN30.fkhPyK21YxN_swhUsfZO2QbcnAdBamjNnXdgXEXOd3s'
);

// =====================================================================
// HELPERS
// =====================================================================
function rng(seed) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const rand = rng(1337);   // seeded, so the city looks the same every time
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = THREE.MathUtils.lerp;
const lerpAngle = (a, b, t) => {
  const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
};
const angleDiff = (a, b) => ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
const distXZ = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const UP = new THREE.Vector3(0, 1, 0);
function randUnit() {
  const v = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
  return v.lengthSq() > 1e-6 ? v.normalize() : v.set(0, 1, 0);
}
const fwdOf = obj => new THREE.Vector3(Math.sin(obj.rotation.y), 0, Math.cos(obj.rotation.y));
const at = (p, h) => new THREE.Vector3(p.x, p.y + h, p.z);

// =====================================================================
// RENDERER / SCENE / LIGHTS
// =====================================================================
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setSize(innerWidth, innerHeight);
const touchDevice = matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0;
renderer.setPixelRatio(Math.min(devicePixelRatio, touchDevice ? 1 : 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// The shadow map is redrawn every 2nd frame (see frame()): drawing it walks the whole
// ~50k-object scene a second time, and for a mostly static world the result is identical.
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
let shadowFrame = 0;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
document.body.prepend(renderer.domElement);

// Graphics quality (resolution/shadows) — set from the Settings panel, saved across sessions.
const GFX_PRESETS = {
  low: { pr: 0.75, shadows: false, shadowSize: 1024 },
  medium: { pr: touchDevice ? 1 : 1.25, shadows: true, shadowSize: 1024 },
  high: { pr: touchDevice ? 1 : 1.5, shadows: true, shadowSize: 2048 },
  ultra: { pr: touchDevice ? 1.5 : 2, shadows: true, shadowSize: 4096 },
};
// A saved quality only counts if the player picked it in Settings (older builds saved automatic downgrades too).
const savedGfx = localStorage.getItem('gfxQuality');
// What this device can handle (device-profile.js): its graphics chip, cores, memory and screen pick the starting
// quality, unless the player chose one in Settings.
const deviceProfile = profileDevice(renderer.getContext()), qualityGovernor = createQualityGovernor(deviceProfile), optimiser = createOptimiser(deviceProfile);
const bg = (key, d, fn) => optimiser.run(key, d, fn);   // a background system, run as often as the optimiser allows (see device-profile.js)
console.info('[device]', deviceProfile.gpu, '→', deviceProfile.tier, '(' + deviceProfile.why + ')');
{ const el = document.getElementById('gfxDevice'); if (el) el.textContent = `This device: ${deviceProfile.why} (${deviceProfile.cores} cores) — Auto starts on ${deviceProfile.tier[0].toUpperCase() + deviceProfile.tier.slice(1)} and adjusts as you play.`; }
let gfxQuality = GFX_PRESETS[savedGfx] && localStorage.getItem('gfxQualityChosen') === '1' ? savedGfx : deviceProfile.tier;
// `persist` is false for the automatic slow-frame downgrade, so one slow moment (an area
// streaming in, another app busy) doesn't leave the player on Low quality forever.
function setGraphicsQuality(level, persist = true) {
  gfxQuality = GFX_PRESETS[level] ? level : 'medium';
  const p = GFX_PRESETS[gfxQuality];
  const pr = Math.min(devicePixelRatio, p.pr, deviceProfile.maxPixelRatio);   // (a sharp screen on a modest chip draws fewer pixels)
  renderer.setPixelRatio(pr);
  perfBudget?.setBasePixelRatio(pr);
  perfBudget?.setQuality(gfxQuality);
  renderer.shadowMap.enabled = p.shadows;
  applyShadowMapSize();   // no-op before `sun` exists; the sun's own setup applies the initial size instead
  if (persist) localStorage.setItem('gfxQuality', gfxQuality);
}
// The shadow render target is only (re)created lazily at its current size —
// changing mapSize after the first render needs the stale one disposed first.
// Split out from setGraphicsQuality() since `sun` doesn't exist yet the first
// time that runs (declared further down this file); the sun's own setup below
// calls this once more right after creating it, using the already-chosen quality.
let manualGraphics=localStorage.getItem('gfxQualityChosen')==='1';   // the player's own choice switches off automatic adjusting
let perfBudget=null;   // created once the scene exists (see below)
let sunReady = false;   // `sun` is declared further down this module; guards against touching it before then
function applyShadowMapSize() {
  if (!sunReady) return;
  const size = GFX_PRESETS[gfxQuality].shadowSize;
  if (sun.shadow.mapSize.width !== size) {
    sun.shadow.mapSize.set(size, size);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
}
setGraphicsQuality(gfxQuality);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe8ff, 90, 280);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1000);

const hemi = new THREE.HemisphereLight(0xcfe6ff, 0x6b5a3a, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff4e0, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);   // placeholder — applyShadowMapSize() below sets the real size for the active quality preset
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 1, far: 300 });
scene.add(sun, sun.target);
sunReady = true;
applyShadowMapSize();

const fx2d = document.getElementById('fx2d');
const g2 = fx2d.getContext('2d');
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  fx2d.width = innerWidth; fx2d.height = innerHeight;
}
addEventListener('resize', resize);
resize();

// =====================================================================
// SKY (gradient dome, sun, moon, clouds)
// =====================================================================
const skyUniforms = { top: { value: new THREE.Color() }, horizon: { value: new THREE.Color() } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(450, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUniforms,
  vertexShader: `varying vec3 vPos;
    void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform vec3 top; uniform vec3 horizon; varying vec3 vPos;
    void main() {
      float h = clamp(normalize(vPos).y, 0.0, 1.0);
      gl_FragColor = vec4(mix(horizon, top, pow(h, 0.6)), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
}));
sky.renderOrder = -1;
scene.add(sky);

const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(10, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff3d1, fog: false }));
const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(7, 16, 12), new THREE.MeshBasicMaterial({ color: 0xdfe6f5, fog: false }));
scene.add(sunDisc, moonDisc);

const SKY = {
  dayTop: new THREE.Color(0x4a90d9), dayHorizon: new THREE.Color(0xcfe8ff),
  duskTop: new THREE.Color(0x34407a), duskHorizon: new THREE.Color(0xffa36b),
  nightTop: new THREE.Color(0x0a1230), nightHorizon: new THREE.Color(0x2a3560),   // a lit city never gets pitch black: the sky glows above it
};

const starGeometry=new THREE.BufferGeometry(),starPositions=new Float32Array(1200*3);
for(let i=0;i<1200;i++){const z=Math.random()*2-1,a=Math.random()*Math.PI*2,r=Math.sqrt(1-z*z);starPositions[i*3]=Math.cos(a)*r*420;starPositions[i*3+1]=z*420;starPositions[i*3+2]=Math.sin(a)*r*420;}
starGeometry.setAttribute('position',new THREE.BufferAttribute(starPositions,3));const spaceStars=new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0xffffff,size:1.2,sizeAttenuation:false,fog:false}));spaceStars.visible=false;scene.add(spaceStars);
const clouds = [];
const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, fog: false, flatShading: true });
const cloudGeo = new THREE.IcosahedronGeometry(1, 1);
// Clouds used to sit only over the starting town (22 within 250 m). Now there's a
// bigger field that wraps around the camera, so the sky is cloudy everywhere.
const CLOUD_SPAN = 1400;   // stays inside the 1000 m draw distance
for (let i = 0; i < 46; i++) {   // soft, layered sprite clouds (see sky-life.js)
  const c = makeCloud(makeTex, rand);
  c.position.set((rand() - 0.5) * CLOUD_SPAN, 95 + rand() * 50, (rand() - 0.5) * CLOUD_SPAN);
  scene.add(c);
  clouds.push(c);
}

perfBudget = createPerformanceBudget({ THREE, scene, camera, renderer, mobile: touchDevice, exclude: [sky, sunDisc, moonDisc, spaceStars, ...clouds] });
perfBudget.setBasePixelRatio(renderer.getPixelRatio());
perfBudget.setQuality(gfxQuality);
perfBudget.attachSky(sky, [sunDisc, moonDisc]);
if (new URLSearchParams(location.search).has('debug')) window.__aw = { renderer, scene, camera, perfBudget, optimiser, get worldIds() { return worldIds; }, get player() { return player; }, get game() { return { hunterGuilds, roadLaw, frontier, prog, stats, vehicles, trafficLights, get militaryAlert() { return militaryAlert; }, setYaw(y, p) { yaw = y; pitch = p; } }; } };

// =====================================================================
// PROCEDURAL TEXTURES (drawn on canvases, so no image files are needed)
// =====================================================================
const maxAniso = renderer.capabilities.getMaxAnisotropy();
function makeTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = maxAniso;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const skyBodies = createSkyBodies({ THREE, scene, makeTex });   // the sun's glow, the moon and its phase, the stars, the planets (sky-bodies.js)
function speckle(g, w, h, count, colors, size = 2) {
  for (let i = 0; i < count; i++) {
    g.fillStyle = colors[Math.floor(rand() * colors.length)];
    g.fillRect(rand() * w, rand() * h, size, size);
  }
}

// Lush lawn grass: thousands of short blades in many greens, dense enough that no soil shows, with soft patches
// of lighter and darker growth. It tiles seamlessly (blades crossing an edge are drawn again on the other side).
// Its own random numbers, so drawing it never changes the city's layout.
const grassTex = makeTex(512, 512, (g, w, h) => {
  const r = rng(4242);
  g.fillStyle = '#4f9a38'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {   // patches
    const x = r() * w, y = r() * h, rad = 40 + r() * 90, light = r() < 0.5;
    for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
      gr.addColorStop(0, light ? 'rgba(150,200,80,.28)' : 'rgba(30,80,25,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
    }
  }
  const greens = ['#3d7f2c', '#468c33', '#56a13b', '#62ad44', '#71b94e', '#4c9535', '#7cc257', '#3a7428', '#8acb5f'];
  g.lineCap = 'round';
  for (let i = 0; i < 26000; i++) {   // blades
    const x = r() * w, y = r() * h, len = 4 + r() * 7, lean = (r() - 0.5) * 4;
    g.strokeStyle = greens[Math.floor(r() * greens.length)]; g.lineWidth = 0.8 + r() * 0.9;
    const offs = [[0, 0]]; if (x < 12) offs.push([w, 0]); if (x > w - 12) offs.push([-w, 0]); if (y < 12) offs.push([0, h]);
    for (const [ox, oy] of offs) {
      g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + lean * 0.3, y + oy - len * 0.6, x + ox + lean, y + oy - len); g.stroke();
    }
  }
});

// One 40m x 40m road tile centred on an intersection; repeated across the city.
const roadTex = makeTex(512, 512, (g) => {
  g.fillStyle = '#8c8c8c'; g.fillRect(0, 0, 512, 512);           // hidden under pavements
  g.fillStyle = '#3a3c40'; g.fillRect(154, 0, 204, 512); g.fillRect(0, 154, 512, 204);   // widened from 128 to 154px (10m -> ~12m)
  speckle(g, 512, 512, 9000, ['rgba(255,255,255,.05)', 'rgba(0,0,0,.18)']);
  g.fillStyle = '#e8e8e8';                                          // edge lines
  for (const x of [160, 352]) { g.fillRect(x, 0, 2, 137); g.fillRect(x, 375, 2, 137); }
  for (const y of [185, 325]) { g.fillRect(0, y, 137, 2); g.fillRect(375, y, 137, 2); }
  g.fillStyle = '#e6c24a';                                          // centre dashes
  for (let y = 4; y < 137; y += 48) { g.fillRect(254, y, 4, 28); g.fillRect(254, y + 371, 4, 28); }
  for (let x = 4; x < 137; x += 48) { g.fillRect(x, 254, 28, 4); g.fillRect(x + 371, 254, 28, 4); }
  g.fillStyle = '#f0f0f0';                                          // zebra crossings
  for (let x = 160; x < 353; x += 13) {
    g.fillRect(x, 141, 7, 32); g.fillRect(x, 339, 7, 32);
    g.fillRect(141, x, 32, 7); g.fillRect(339, x, 32, 7);
  }
});

const paveTex = makeTex(128, 128, (g, w, h) => {
  g.fillStyle = '#bdb8ae'; g.fillRect(0, 0, w, h);
  speckle(g, w, h, 1500, ['#b0aba1', '#c9c4ba', '#a9a49a']);
  g.fillStyle = '#9d988f';
  for (let i = 0; i < 128; i += 32) { g.fillRect(i, 0, 2, 128); g.fillRect(0, i, 128, 2); }
});
paveTex.repeat.set(15, 15);

const woodTex = makeTex(256, 256, (g) => {
  const tones = ['#a8784f', '#9c6e47', '#b3835a', '#a27350'];
  for (let i = 0; i < 8; i++) {
    g.fillStyle = tones[i % 4]; g.fillRect(0, i * 32, 256, 32);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, i * 32, 256, 2);
    g.fillRect(((i * 97) % 200) + 20, i * 32, 2, 32);
  }
  speckle(g, 256, 256, 1500, ['rgba(0,0,0,.08)', 'rgba(255,255,255,.06)']);
});
woodTex.repeat.set(3, 3);

const roofTex = makeTex(128, 128, (g) => {
  g.fillStyle = '#a5432f'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) {
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, y + 13, 128, 3);
    for (let x = (y / 16 % 2) * 8; x < 128; x += 16) g.fillRect(x, y, 2, 16);
  }
});
roofTex.repeat.set(0.5, 0.5);

const sandTex = makeTex(256, 256, (g, w, h) => {
  g.fillStyle = '#d9c49a'; g.fillRect(0, 0, w, h);
  speckle(g, w, h, 5000, ['#cdb68a', '#e4d1aa', '#c9b185']);
});
sandTex.repeat.set(6, 6);

// Building facades: each texture is 4 window bays x 4 floors = 12m x 12m.
const FACADE_STYLES = [
  { wall: '#d9c7a7', frame: '#a8916d', glass: '#3f5a70', glass2: '#8fb3cc' },
  { wall: '#7a5245', brick: '#9a6a5a', frame: '#e8e0d0', glass: '#344b5e', glass2: '#86a6bf' },
  { wall: '#efeae0', frame: '#c4bba9', glass: '#45627a', glass2: '#a5c4da' },
  { wall: '#7f8e9b', frame: '#5d6a75', glass: '#2f4458', glass2: '#86b0d1', wide: true },
  { wall: '#26323e', frame: '#3a4856', glass: '#3b6a8f', glass2: '#a9d2ef', wide: true },
  { wall: '#e2b48a', frame: '#b8875f', glass: '#3e566b', glass2: '#94b4ca' },
];
function windowRect(b, f, wide) {
  const x = b * 64, y = f * 64;
  return wide ? [x + 4, y + 6, 56, 50] : [x + 16, y + 12, 32, 40];
}
const facades = FACADE_STYLES.map(s => {
  const color = makeTex(256, 256, (g) => {
    g.fillStyle = s.wall; g.fillRect(0, 0, 256, 256);
    if (s.brick) {
      for (let y = 0; y < 256; y += 8) for (let x = (y / 8 % 2) * 8 - 16; x < 256; x += 16) {
        g.fillStyle = rand() < 0.5 ? s.brick : '#8e5f50';
        g.fillRect(x + 1, y + 1, 14, 6);
      }
    } else {
      speckle(g, 256, 256, 1200, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.05)']);
    }
    for (let f = 0; f < 4; f++) {
      g.fillStyle = s.frame; g.fillRect(0, f * 64 + 60, 256, 4);  // floor band
      for (let b = 0; b < 4; b++) {
        const [wx, wy, ww, wh] = windowRect(b, f, s.wide);
        g.fillStyle = s.frame; g.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
        const grd = g.createLinearGradient(wx, wy, wx + ww, wy + wh);
        grd.addColorStop(0, s.glass2); grd.addColorStop(0.5, s.glass); grd.addColorStop(1, s.glass);
        g.fillStyle = grd; g.fillRect(wx, wy, ww, wh);
        g.fillStyle = s.frame; g.fillRect(wx + ww / 2 - 1, wy, 2, wh);
        if (!s.wide) g.fillRect(wx - 4, wy + wh + 3, ww + 8, 3);  // sill
      }
    }
  });
  // Emissive mask: random windows light up at night
  const glow = makeTex(256, 256, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
    for (let f = 0; f < 4; f++) for (let b = 0; b < 4; b++) {
      if (rand() > 0.45) continue;
      const [wx, wy, ww, wh] = windowRect(b, f, s.wide);
      g.fillStyle = rand() < 0.75 ? '#ffd58a' : '#cfe6ff';
      g.fillRect(wx, wy, ww, wh);
    }
  });
  return { color, glow, style: s };
});

// =====================================================================
// WORLD HELPERS
// =====================================================================
const colliders = [];      // axis-aligned boxes on the ground plane
// Every add or remove bumps colVer, so the collider grid (collidersAround, below) knows to rebuild. (Nothing assigns
// colliders[i] directly; code that moves a collider's bounds in place calls colliderMoved().)
let colVer = 0; const colliderMoved = () => { colVer++; };
for (const m of ['push', 'pop', 'shift', 'unshift', 'splice']) { const f = Array.prototype[m]; Object.defineProperty(colliders, m, { value(...a) { colVer++; return f.apply(this, a); }, enumerable: false }); }
// Declared here (not down by updateTasks(), where it conceptually lives) because
// addBuilding()'s CCTV cameras call addTask() during the very first world-building
// pass, long before the code near updateTasks() would otherwise run.
const tasks = [];
// Same story: addPet()'s horses register a "Ride the horse" interactable during
// the very first world-building pass too, long before this would otherwise exist.
const interactables = [];
// Same story again: the chapel's organ seat pushes into sitSpots during the
// very first world-building pass, before this would otherwise be declared.
const sitSpots = [];
const camBlockers = [];    // meshes the camera should not pass through
const glowMats = [];       // materials whose windows glow at night
const planeBlocks = [];    // building footprints + heights, so flying into a tower crashes your plane
const mountains = [];       // {x,z,r,h} cone-shaped peaks — groundY() ramps elevation up their slope so they're real climbable terrain
const CAVE_BOUNDS = { x0: -414, x1: -386, z0: 758, z1: 808 };   // the Ashford Cave tunnel+chamber footprint, kept flat despite sitting inside a mountain's radius
let supportSkills=null,cityServices=null,supportCounters={dungeons:0,bosses:0};
function persistSupportProgress(){if(alignmentUserId&&supportSkills)try{localStorage.setItem('support:'+alignmentUserId,JSON.stringify({skill:supportSkills.snapshot(),counters:supportCounters,kills:monsterQuestKills}));}catch{}}
let cityLife=null,monsterQuestKills=0;
let roadLaw=null,hunterGuilds=null,frontier=null,border=null,yabatan=null,venues=null,powerGrid=null,helipads=null,drones=null,lostPeak=null;   // law, guild system and the northern frontier (created after the base world)
let poisonLand = null;
let interiorFloorAt = null;   // upper floors, lifts and stairs inside buildings (interiors.js)
let resistingUntil = 0;   // you fought the police or the military recently: the patrol ships may open fire (arrest first otherwise)
let wilds = null;   // the forests along the south, the hidden church and the snow monsters outside the shield (wilds.js)
let skyCity = null, deepCity = null, shipyard = null, spaceWing = null;   // shipyard: Orbital Forge (spaceships.js)   // Skyhaven (sky-city.js) and Deephaven (deep-city.js)
let spaceCentre = null, ghostIsland = null, worldAudio = null;
let harbour = null, townPlaces = null, transport = null, harbourBridge = null, urban = null, sewers = null, regionalEnvironment = null, metro = null;
const buildings = [];      // every city building, so it can be destroyed

function mesh(geo, color, parent = scene) {
  const mat = color instanceof THREE.Material ? color : new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
function box(w, h, d, x, y, z, color, collide = true) {
  const m = mesh(new THREE.BoxGeometry(w, h, d), color);
  m.position.set(x, y, z);
  if (collide) colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  return m;
}
// Push a circle (p, radius r) out of every collider. Returns true if it hit something.
// Solid props (solid-props.js): built from what's on screen once the world has loaded. Anything that moves between two
// looks 3 seconds apart (people, monsters, animals, rides, traffic) is left out, and so are vehicles.
const solidProps = createSolidProps(THREE);
let solidPropsTimer = null;
function rebuildSolidProps() {
  clearTimeout(solidPropsTimer);
  solidPropsTimer = setTimeout(() => {
    scene.updateMatrixWorld(true);
    const before = new Map(); scene.traverse(o => { if (o.isMesh) { const e = o.matrixWorld.elements; before.set(o, e[12] + e[13] * 7 + e[14] * 13 + e[0] * 17 + e[2] * 19); } });
    setTimeout(() => {
      scene.updateMatrixWorld(true);
      const skip = new Set([player, ...vehicles.map(v => v.group), skyCity?.ship, ...(spaceWing?.patrols || []).map(s => s.group)].filter(Boolean)), box = new THREE.Box3(), sizes = new Map();   // (each group measured once: many moving things share one)
      for (const [o, h] of before) { const e = o.matrixWorld.elements; if (Math.abs(e[12] + e[13] * 7 + e[14] * 13 + e[0] * 17 + e[2] * 19 - h) < 1e-4) continue;
        let q = o; while (q.parent && q.parent !== scene) { let sz = sizes.get(q.parent); if (!sz) { box.setFromObject(q.parent); sizes.set(q.parent, sz = box.getSize(new THREE.Vector3())); } if (Math.max(sz.x, sz.z) > 12) break; q = q.parent; } skip.add(q); }
      // built a few milliseconds per frame (no freeze while you play); the old solids work until the new set is ready
      solidProps.buildInSlices(scene, { skip, groundY: (x, z, y) => groundY(x, z, y), colliders, stairs: stairRamps.map(r => ({ minX: r.x0, maxX: r.x1, minZ: r.z0, maxZ: r.z1 })), seats: sitSpots })
        .then(n => console.log('[solid-props]', n, 'things made solid,', skip.size, 'moving things left out'));
    }, 3000);
  }, 50);
}
// Fast movers (high level speed, sprinting, dashing, a slow frame) can cover more than a wall's thickness in one frame
// and come out the other side. So a long move is replayed in short steps, each one checked against the walls.
function sweepCollide(from, p, r) {
  const dx = p.x - from.x, dz = p.z - from.z, n = Math.min(60, Math.ceil(Math.hypot(dx, dz) / 0.15));
  if (n <= 1) return collide(p, r);
  p.x = from.x; p.z = from.z; let hit = false;
  for (let i = 0; i < n; i++) { p.x += dx / n; p.z += dz / n; if (collide(p, r)) hit = true; }
  return hit;
}
// A vehicle's footprint in its own frame (half length, half width, roof height), measured once from its model
// with it turned straight, so a bus blocks like a bus and a bike like a bike.
const _fpBox = new THREE.Box3(), _fpPos = new THREE.Vector3(), _fpQuat = new THREE.Quaternion();
function vehicleFootprint(v) {
  if (v._fp) return v._fp;
  const g = v.group; _fpPos.copy(g.position); _fpQuat.copy(g.quaternion);
  g.position.set(0, 0, 0); g.quaternion.identity(); g.updateMatrixWorld(true);
  // measured from the model's own parts (not riders, carried things or effects added later)
  _fpBox.makeEmpty(); g.traverse(o => { if (o.isMesh && o.visible && o.geometry && !/person|npc|rider|driver/i.test(o.name || '')) { o.geometry.boundingBox || o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if (bb.max.y - bb.min.y > 0.03) _fpBox.union(bb); /* flat shadows and decals don't count */ } });
  g.position.copy(_fpPos); g.quaternion.copy(_fpQuat); g.updateMatrixWorld(true);
  if (_fpBox.isEmpty()) return { cx: 0, cz: 0, hx: 0.9, hz: (v.length || 4.2) / 2, top: 1.6 };   // (model not built yet: measure again later)
  const hx = (_fpBox.max.x - _fpBox.min.x) / 2, hz = (_fpBox.max.z - _fpBox.min.z) / 2;
  if (!(hx > 0.05 && hz > 0.05 && hx < 40 && hz < 40)) return v._fp = { cx: 0, cz: 0, hx: 0.9, hz: (v.length || 4.2) / 2, top: 1.6 };
  return v._fp = { cx: (_fpBox.max.x + _fpBox.min.x) / 2, cz: (_fpBox.max.z + _fpBox.min.z) / 2, hx: hx * 0.95, hz: hz * 0.95, bottom: _fpBox.min.y, top: _fpBox.max.y };
}
var vehiclesSolid = false;   // set when the player first moves (var: read while the world is still being built)
const _vpw = new THREE.Vector3(), _vpE = new THREE.Euler();
function vehiclePushOne(v, g, p, r) {
  if (!g.visible || !g.parent) return false;
  const w = g.parent === scene ? g.position : g.getWorldPosition(_vpw);
  if (Math.abs(w.x - p.x) > 25 || Math.abs(w.z - p.z) > 25) return false;
  const fp = vehicleFootprint(v), y0 = w.y + Math.max(-0.5, fp.bottom ?? 0);
  if (p.y > w.y + fp.top - 0.35 || p.y < y0 - 1.6) return false;   // standing on its roof, or well below it
  const ry = g.parent === scene ? g.rotation.y : _vpE.setFromQuaternion(g.getWorldQuaternion(_fpQuat), 'YXZ').y;
  const c = Math.cos(ry), sn = Math.sin(ry);
  // the player's position in the vehicle's own frame
  const dx = p.x - w.x, dz = p.z - w.z, lx = dx * c - dz * sn - fp.cx, lz = dx * sn + dz * c - fp.cz;
  if (Math.abs(lx) >= fp.hx + r || Math.abs(lz) >= fp.hz + r) return false;
  const qx = clamp(lx, -fp.hx, fp.hx), qz = clamp(lz, -fp.hz, fp.hz);
  let ox = lx - qx, oz = lz - qz, d = Math.hypot(ox, oz), mx, mz;
  if (d > 1e-4) { if (d >= r) return false; mx = ox / d * (r - d); mz = oz / d * (r - d); }
  else {   // inside the box: out by the nearest side
    const px = fp.hx + r - Math.abs(lx), pz = fp.hz + r - Math.abs(lz);
    if (px < pz) { mx = (lx < 0 ? -1 : 1) * px; mz = 0; } else { mx = 0; mz = (lz < 0 ? -1 : 1) * pz; }
  }
  // back to the world
  p.x += mx * c + mz * sn; p.z += -mx * sn + mz * c;
  return true;
}
function vehiclesPushPlayer(p, r) {
  let hit = false;
  for (const v of vehicles) { if (v === driving || v.carriedBy || v.stolenBy === 'gone' || v.exploded && !v.group.visible) continue; if (vehiclePushOne(v, v.group, p, r)) hit = true; }
  for (const m of workMachines) { if (m.stolen || vehicles.includes(m)) continue; if (vehiclePushOne(m, m.group, p, r)) hit = true; }
  return hit;
}
let woodland = null;   // the forest on the open land (woodland.js), once it is planted
function collide(p, r) {
  let hit = false;
  for (const c of collidersAround(p.x, p.z, r * 3 + 1.5)) {   // only the walls near here, not every wall in the world (wide enough for where a push could move you)
    if(p.x<c.minX-r||p.x>c.maxX+r||p.z<c.minZ-r||p.z>c.maxZ+r)continue;
    if(c.circleRadius!=null){const dx=p.x-c.circleX,dz=p.z-c.circleZ,d=Math.hypot(dx,dz),limit=r+c.circleRadius;if(d<limit){hit=true;p.x+=dx/(d||1)*(limit-d);p.z+=dz/(d||1)*(limit-d);if(d<.0001)p.x=c.circleX+limit;}continue;}
    if(c.baseYAt){const base=c.baseYAt(p.x,p.z);if(p.y<base-.8||p.y>base+2)continue;}
    const cx = clamp(p.x, c.minX, c.maxX), cz = clamp(p.z, c.minZ, c.maxZ);
    const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    hit = true;
    if (d2 > 1e-6) {
      const d = Math.sqrt(d2);
      p.x += dx / d * (r - d); p.z += dz / d * (r - d);
    } else {
      const opts = [[c.minX - r - p.x, 0], [c.maxX + r - p.x, 0], [0, c.minZ - r - p.z], [0, c.maxZ + r - p.z]];
      opts.sort((a, b) => Math.abs(a[0] + a[1]) - Math.abs(b[0] + b[1]));
      p.x += opts[0][0]; p.z += opts[0][1];
    }
  }
  // vehicles are solid to walk into too: parked, driving or wrecked, you go round them (or climb on top), not through
  // (once you're in the game, not while the world is being built; not while riding a bus, taxi, train or anything else)
  if (p === player.position && vehiclesSolid && !sitting && !inCar && !passengerNow() && vehiclesPushPlayer(p, r)) hit = true;
  if (woodland?.push(p, r)) hit = true;   // the trunks of the woodland (woodland.js)
  // everything visible that stands on the ground is solid to walk into (solid-props.js)
  if (p === player.position && solidProps.count && !sitting && !inCar && solidProps.push(p, r)) hit = true;
  // The world ends at the rim of the Aegis Shield dome, where the border fence is.
  // (Dungeons, interiors, the subway and sewers live far outside it and aren't affected.)
  if (p === player.position && story?.clampOutside(p)) return hit;   // outside the dome: between the dome and the river
  { const dx = p.x - DOME.x, dz = p.z - DOME.z, d = Math.hypot(dx, dz);
    if (d > PLAY_R && d < PLAY_R + 60) { p.x = DOME.x + dx / d * PLAY_R; p.z = DOME.z + dz / d * PLAY_R; } }
  return hit;
}
// Spatial grid over the colliders, so "is there a wall here?" only looks at the walls nearby (20 m cells).
const COL_CELL = 20; let colGridVer = -1; const colGrid = new Map(), colBig = [];
function buildColGrid() {
  colGrid.clear(); colBig.length = 0; colGridVer = typeof colVer === 'undefined' ? colliders.length : colVer;
  colliders.forEach((c, n) => {
    c._n = n;   // its place in the list, so walls are always tested in the same order
    const x0 = Math.floor(c.minX / COL_CELL), x1 = Math.floor(c.maxX / COL_CELL), z0 = Math.floor(c.minZ / COL_CELL), z1 = Math.floor(c.maxZ / COL_CELL);
    if (!((x1 - x0 + 1) * (z1 - z0 + 1) <= 900)) { colBig.push(c); return; }   // huge (or odd) ones are always tested
    for (let i = x0; i <= x1; i++) for (let k = z0; k <= z1; k++) { const key = i * 100003 + k; let l = colGrid.get(key); if (!l) colGrid.set(key, l = []); l.push(c); }
  });
}
function collidersNear(x, z) {
  if (colGridVer !== (typeof colVer === 'undefined' ? colliders.length : colVer)) buildColGrid();
  return colGrid.get(Math.floor(x / COL_CELL) * 100003 + Math.floor(z / COL_CELL)) || [];
}
// every collider that could touch a circle of radius r at (x, z): its grid cells plus the huge ones, each once,
// in list order (the same walls, in the same order, that checking the whole list would find)
const colAround = []; let colStamp = 0;
function collidersAround(x, z, r) {
  if (colGridVer !== (typeof colVer === 'undefined' ? colliders.length : colVer)) buildColGrid();
  colAround.length = 0; colStamp++;
  const x0 = Math.floor((x - r) / COL_CELL), x1 = Math.floor((x + r) / COL_CELL), z0 = Math.floor((z - r) / COL_CELL), z1 = Math.floor((z + r) / COL_CELL);
  for (let i = x0; i <= x1; i++) for (let k = z0; k <= z1; k++) { const l = colGrid.get(i * 100003 + k); if (l) for (const c of l) if (c._s !== colStamp) { c._s = colStamp; colAround.push(c); } }
  for (const c of colBig) if (c._s !== colStamp) { c._s = colStamp; colAround.push(c); }
  if (colAround.length > 1) colAround.sort((a, b) => a._n - b._n);
  return colAround.slice();   // a copy: collide() can be called again from inside a push (never share the buffer)
}
const insideCollider = p => colliders.some(c => c.circleRadius!=null ? Math.hypot(p.x-c.circleX,p.z-c.circleZ)<c.circleRadius : p.x>c.minX&&p.x<c.maxX&&p.z>c.minZ&&p.z<c.maxZ);

// City layout: roads every 40m (10m wide), blocks in between with 15cm-high pavements.
const CURB = 0.15;
// The bridge lands at Riverside's bank: its ramp ends at the gate in the perimeter wall (z 632), where the land
// begins. (It used to run on 14 m into the estate, to z 658, so its railings stood across the street along the wall
// and the pavement crossing at z 649: residents on either side of the gate could never cross there.)
const BRIDGE_X = 0, BRIDGE_HALF_W = 7, BRIDGE_Z0 = 160, BRIDGE_Z1 = 628, BRIDGE_Y = CURB + 0.4;
const RIVERSIDE_Z0 = 640, RIVERSIDE_Z1 = 780, RIVERSIDE_X0 = -80, RIVERSIDE_X1 = 80;
// Riverside's perimeter wall stands at the edge of its land (8 m out from the centre line of the outer streets, where
// the bank ends), so the outer streets (x -80, x 80, z 640) lie whole inside it. It used to stand on those centre
// lines, down the middle of three streets: half of each was a strip outside the wall going nowhere, and cars turning
// at the corners met the wall. A gated estate's wall runs behind its perimeter road, never along its middle.
const RIVERSIDE_WALL = { x0: RIVERSIDE_X0 - 7.7, x1: RIVERSIDE_X1 + 7.7, z0: RIVERSIDE_Z0 - 7.7, z1: RIVERSIDE_Z1 };
const CAPITAL_X0 = 120, CAPITAL_X1 = 440, CAPITAL_Z0 = 680, CAPITAL_Z1 = 920;
// Bascule lift section of the river bridge — raises for ship traffic.
const GAP0 = 400, GAP1 = 416, GAP_JUMP_SPEED = 18;
// The deck is 0.55 m up; the streets at each end are not. Each end gets an approach ramp (about 4.5 %, like a real
// bridge approach) instead of the half-metre wall-like step you met coming off Riverside's streets or the Ashford road.
const BRIDGE_RAMP_A = { z0: BRIDGE_Z0 - 4, z1: BRIDGE_Z0 + 8, y0: 0.02 }, BRIDGE_RAMP_R = { z0: BRIDGE_Z1 - 8, z1: BRIDGE_Z1 + 4, y1: 0.08 };
function bridgeRamp(z, h) {
  if (z < BRIDGE_RAMP_A.z1) return BRIDGE_RAMP_A.y0 + (BRIDGE_Y - BRIDGE_RAMP_A.y0) * Math.max(0, (z - BRIDGE_RAMP_A.z0) / (BRIDGE_RAMP_A.z1 - BRIDGE_RAMP_A.z0));
  if (z > BRIDGE_RAMP_R.z0) return BRIDGE_Y + (BRIDGE_RAMP_R.y1 - BRIDGE_Y) * Math.min(1, (z - BRIDGE_RAMP_R.z0) / (BRIDGE_RAMP_R.z1 - BRIDGE_RAMP_R.z0));
  return h;
}
const liftPlaneBlocks=[];
let bridgeLeafNorth = null, bridgeLeafSouth = null, bridgeLiftAngle = 0, bridgeLiftState = 'down', bridgeLiftT = 20;
const bridgePostLights = [], bridgeWarnStrips = [];
const ROUNDABOUT_CENTRES=[];
function groundY(x, z, bodyY = null) {
  if (z < -9000) { const raceFloor = race?.groundAt(x, z); if (raceFloor != null) return raceFloor; }   // Ashford Racing track worlds
  if (x > 590 - 110 && x < 720 && z > 910 && z < 1045) { const pr = residenceGround(x, z, bodyY ?? (inCar && driving ? driving.group.position.y : player?.position.y ?? 0)); if (pr != null) return pr; }   // the Presidential Residence: its rock, its floors, its bunker
  { const wf = walkIns.floorAt(x, z, bodyY); if (wf != null) return wf; }   // inside a walk-in building: its floors, stairs and lift (walkin.js)
  if (x < -5080 && x > -7100 && interiorFloorAt) {   // inside buildings: upper floors, lift cabs, staircases and escalators
    const f = interiorFloorAt(x, z, bodyY ?? player?.position.y ?? 0); if (f != null) return f;
    for (const r of stairRamps) if (r.interior && x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return r.y0 + (z - r.z0) / (r.z1 - r.z0) * (r.y1 - r.y0);
  }
  if (skyCity || deepCity) { const by = bodyY ?? (inCar && driving ? driving.group.position.y : player?.position.y ?? 0);
    const sky = skyCity?.groundAt(x, z, by); if (sky != null) return sky;      // Skyhaven, 200 m up (only when you're up there)
    const deep = deepCity?.groundAt(x, z, by); if (deep != null) return deep; } // Deephaven, on the sea floor (only when you're down there)
  // the harbour bridge first: it crosses over Anthos Bay, and only counts when you're up on its deck (so you never drop through it onto the beach)
  if(harbourBridge){const deck=harbourBridge.groundAt(x,z,bodyY ?? (inCar&&driving?driving.group.position.y:player?.position.y??0));if(deck!=null&&deck>0.6)return deck;}
  const bayFloor=resortBeach?.groundAt(x,z);if(bayFloor!=null)return bayFloor;   // Anthos Bay sand, decks and jetty (checked first: other layers treat this spot as open sea)
  const railwayFloor=intercityRail?.groundAt(x,z,bodyY??player.position.y);if(railwayFloor!=null)return railwayFloor;   // overhead railway stations
  const hillFloor=hills?.groundAt(x,z,bodyY??(inCar&&driving?driving.group.position.y:player?.position.y??0));if(hillFloor!=null)return hillFloor;   // Highcliff Hills: real slopes
  if(homeBuilder){const hb=homeBuilder.groundAt(x,z,bodyY??player?.position.y??0);if(hb!=null)return hb;}   // the houses you build (Maple Fields or your own land): their floors, stairs, pools and building sites
  const estateFloor=estate?.groundAt(x,z,bodyY??player.position.y);if(estateFloor!=null)return estateFloor;   // The Reserve: mansion upper floors and staircases
  const linkFloor=roadLinks?.groundAt(x,z);if(linkFloor!=null)return linkFloor;   // country roads over the hills, on embankments
  const ridgeFloor=ridge?.groundAt(x,z,bodyY??(inCar&&driving?driving.group.position.y:player.position.y));if(ridgeFloor!=null)return ridgeFloor;   // Sunset Ridge
  const padFloor = helipads?.groundAt(x, z, bodyY ?? player.position.y); if (padFloor != null) return padFloor;   // rooftop helipads
  const peakFloor = lostPeak?.groundAt(x, z, bodyY ?? player.position.y); if (peakFloor != null) return peakFloor;   // Mount Aurelia's summit
 const poisonFloor=poisonLand?.groundAt(x,z);if(poisonFloor!=null)return poisonFloor;
  const baseFloor=basements?.groundAt(x,z);if(baseFloor!=null)return baseFloor;   // the mansions' basement level (its pool is sunk)
  const adminFloor=adminEstate?.groundAt(x,z,bodyY??player?.position.y??0);if(adminFloor!=null)return adminFloor;   // the admin estate (its raised pool deck)
  const slumFloor=slumGroundAt(x,z,bodyY??(inCar&&driving?driving.group.position.y:player?.position.y));if(slumFloor!=null)return slumFloor;   // (the tenement's floors, stairs and balcony depend on how high you are)   // Cinder Row: dirt plots and lanes
  const ghostFloor=ghostIsland?.groundAt(x,z);if(ghostFloor!=null)return ghostFloor;
  const spaceFloor=spaceCentre?.groundAt(x,z,bodyY??player.position.y);if(spaceFloor!=null)return spaceFloor;
  if(ROUNDABOUT_CENTRES.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<9.5))return .17;
  const metroFloor=metro?.groundAt(x,z);if(metroFloor!=null)return metroFloor;
  const navyFloor=navy?.groundAt(x,z);if(navyFloor!=null)return navyFloor;
  const residenceFloor=regionalFacilities?.groundAt(x,z);if(residenceFloor!=null)return residenceFloor;
  const expandedFloor=worldExpansion?.groundAt(x,z);if(expandedFloor!=null)return expandedFloor;
  const sewerFloor=sewers?.groundAt(x,z);if(sewerFloor!=null)return sewerFloor;
  const platformFloor=transport?.groundAt(x,z);if(platformFloor!=null)return platformFloor;
  const urbanFloor=urban?.groundAt(x,z);if(urbanFloor!=null)return urbanFloor;
  if(harbourBridge){const floor=harbourBridge.groundAt(x,z,bodyY ?? (inCar&&driving?driving.group.position.y:player.position.y));if(floor!=null)return floor;}
  const dockFloor = harbour?.groundAt(x,z); if (dockFloor != null) return dockFloor;
  const terminalFloor = townPlaces?.floorAt(x,z); if (terminalFloor != null) return terminalFloor;
  for (const r of stairRamps) {
    if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return r.y0 + (z - r.z0) / (r.z1 - r.z0) * (r.y1 - r.y0);
  }
  if(x>BRIDGE_X-BRIDGE_HALF_W&&x<BRIDGE_X+BRIDGE_HALF_W&&z>BRIDGE_Z0-4&&z<BRIDGE_Z1+4)return bridgeRamp(z,liftBridgeSurface(z,bridgeLiftAngle,BRIDGE_Y,GAP0,GAP1).height??-2);
  const regionFloor=regionalEnvironment?.groundAt(x,z);if(regionFloor!=null)return regionFloor;
  if (x >= RIVERSIDE_X0 && x <= RIVERSIDE_X1 && z >= RIVERSIDE_Z0 && z <= RIVERSIDE_Z1) {   // Riverside, across the bridge
    const lx2 = ((x % 40) + 40) % 40, lz2 = ((z % 40) + 40) % 40;
    return lx2 > 6 && lx2 < 34 && lz2 > 6 && lz2 < 34 ? CURB : 0;
  }
  if (x >= CAPITAL_X0 && x <= CAPITAL_X1 && z >= CAPITAL_Z0 && z <= CAPITAL_Z1) {   // Ashford Capital, across the other bridge
    const lx3 = ((x % 40) + 40) % 40, lz3 = ((z % 40) + 40) % 40;
    return lx3 > 6 && lx3 < 34 && lz3 > 6 && lz3 < 34 ? CURB : 0;
  }
  if (x >= -300 && x <= 300 && z > 187 && z < 900 && !(x > 18 && x < 22 && z < 206)) return -2;
  if (x > 1000) return 0;                                    // dungeon arena floor
  if (x > 18 && x < 22 && z > 164 && z < 206) return CURB;   // harbour pier
  if (x >= CAVE_BOUNDS.x0 && x <= CAVE_BOUNDS.x1 && z >= CAVE_BOUNDS.z0 && z <= CAVE_BOUNDS.z1) return 0;   // hollowed out of the massif below, stays flat
  if (mountains.length) {
    let peakY = -1;
    for (const m of mountains) { const d = Math.hypot(x - m.x, z - m.z); if (d < m.r) peakY = Math.max(peakY, m.h * (1 - d / m.r)); }
    if (peakY >= 0) return peakY;
  }
  if (Math.abs(x) > 160 || Math.abs(z) > 160) return 0;
  const lx = ((x % 40) + 40) % 40, lz = ((z % 40) + 40) % 40;
  return lx > 8 && lx < 32 && lz > 8 && lz < 32 ? CURB : 0;   // roads widened from 10m to ~12m
}

// =====================================================================
// GROUND, ROADS, PAVEMENTS
// =====================================================================
// Was 1800x1300 (z: -650..650) — the mountains/forest (z up to ~950) and Ashford
// Capital (z up to 920) both sit past that far edge, so the ground mesh just
// stopped short of them and you'd see empty void under part of the terrain.
const groundTex = grassTex.clone(); groundTex.repeat.set(150, 215); groundTex.needsUpdate = true;
const ground = mesh(new THREE.PlaneGeometry(1800, 2100), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 1 }));
ground.rotation.x = -Math.PI / 2;
ground.castShadow = false;
// Grass for the rest of the land inside the shield dome (the original ground only
// covered x -900..900, z -1050..1050). It sits just below the main ground.
{ const tex = grassTex.clone(); tex.repeat.set(230, 230); tex.needsUpdate = true;
  const outer = mesh(new THREE.CircleGeometry(DOME.r + 2, 160), new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }));
  outer.rotation.x = -Math.PI / 2; outer.position.set(DOME.x, -0.03, DOME.z); outer.castShadow = false; outer.userData.noCull = true; holeMaterial(outer.material); }
holeMaterial(ground.material);   // the ground has the ponds cut out of it (ponds.js)

roadTex.repeat.set(330 / 40, 330 / 40);
roadTex.offset.set(0.375, 0.375);   // puts an intersection exactly at the origin
const roads = mesh(new THREE.PlaneGeometry(330, 330), new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.95 }));
roads.rotation.x = -Math.PI / 2;
roads.position.y = 0.02;
roads.castShadow = false;

const curbMat = new THREE.MeshStandardMaterial({ color: 0x9a968d, roughness: 0.9 });
const paveMat = new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.95 });
const lawnTex = grassTex.clone(); lawnTex.repeat.set(7, 7); lawnTex.needsUpdate = true;
const lawnMat = new THREE.MeshStandardMaterial({ map: lawnTex, roughness: 1 });
const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 1 });
const lawnRects = [];   // the raised lawns inside pavement blocks (homes, parks): real grass grows on them too
function pavement(x, z, innerMat) {
  if (innerMat === lawnMat) lawnRects.push({ minX: x - 9.6, maxX: x + 9.6, minZ: z - 9.6, maxZ: z + 9.6 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(24, CURB, 24), [curbMat, curbMat, paveMat, curbMat, curbMat, curbMat]);
  m.position.set(x, CURB / 2, z);
  m.receiveShadow = true;
  scene.add(m);
  if (innerMat) {
    const l = mesh(new THREE.PlaneGeometry(20, 20), innerMat);
    l.rotation.x = -Math.PI / 2;
    l.position.set(x, CURB + 0.01, z);
    l.castShadow = false;
  }
}

// =====================================================================
// TREES
// =====================================================================
const leafGeo = new THREE.IcosahedronGeometry(1, 2);
const trunkGeo = new THREE.CylinderGeometry(0.15, 0.25, 2.2, 7);
const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 1 });
const leafMats = [0x4a683c, 0x537442, 0x405d36, 0x607849].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }));
// Every tree is solid (a small trunk collider) and has a condition. Fallen trees stop blocking the way.
const forest = createForest(scene, {
  onAdd: t => { const h = 0.3 * Math.max(0.8, t.s); t.collider = { minX: t.x - h, maxX: t.x + h, minZ: t.z - h, maxZ: t.z + h, tree: t }; colliders.push(t.collider); },
  onFall: t => { const i = colliders.indexOf(t.collider); if (i >= 0) colliders.splice(i, 1); },
  onRegrow: t => { colliders.push(t.collider); },
});
function addTree(x, z, s = 1, trafficIsland=false, species=null) {
  if(!trafficIsland){const safe=roadsidePosition(x,z,13);x=safe.x;z=safe.z;}
  const y0 = groundY(x, z), kind = species ? TREE_SHAPE[species] : pickKind(x, z);
  return forest.add(x, y0, z, { kind, species: species || kind, owner: 'GOV', scale: s * 0.9 });   // street and park trees are planted by the council   // real trees: trunk, branches, layered canopy (see trees.js); the forest adds the trunk collider
}

// =====================================================================
// BUILDINGS
// =====================================================================
const roofMat = new THREE.MeshStandardMaterial({ color: 0x6d6d6d, roughness: 0.95 });
const woodMatPlain = new THREE.MeshStandardMaterial({ color: 0x9c6e47, roughness: 0.9 });
const AWNING_COLORS = [0xc0392b, 0x2e86de, 0x27ae60, 0xf39c12, 0x8e44ad];

function facadeMats(f, w, h, d) {
  const offX = Math.floor(rand() * 4) / 4, offY = Math.floor(rand() * 4) / 4;
  const make = (len) => {
    const map = f.color.clone(), emap = f.glow.clone();
    for (const t of [map, emap]) { t.repeat.set(len / 12, h / 12); t.offset.set(offX, offY); t.needsUpdate = true; }
    const m = new THREE.MeshStandardMaterial({ map, emissiveMap: emap, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.8 });
    glowMats.push(m);
    return m;
  };
  const side = make(d), front = make(w);
  return [side, side, roofMat, roofMat, front, front];   // +x, -x, top, bottom, +z, -z
}

function addTower(x, baseY, z, w, h, d, f, collide) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), facadeMats(f, w, h, d));
  m.position.set(x, baseY + h / 2, z);
  m.castShadow = m.receiveShadow = true;
  scene.add(m);
  camBlockers.push(m);
  if(Math.abs(x-20)<65&&Math.abs(z-22)<65)detailNearbyTower({box,x,z,w,h,d,baseY,parent:m});
  if (collide) colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  planeBlocks.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, top: baseY + h + 0.4 });
  box(w + 0.4, 0.4, d + 0.4, x, baseY + h + 0.2, z, f.style.frame, false);   // cornice
  return baseY + h + 0.4;
}

// Declared here (rather than down by the Edinburgh/civic code, where it originally
// lived) so addBuilding() below can register every generic building into it too —
// every building in the game now has a real, enterable door, not just civic ones.
const civicBuildings = [];
const stairRamps = []; // exterior fire-escape stairs you can actually walk/climb — see groundY()
let buildingAddressN = 100;
// Walk-in buildings (walkin.js): every city building has real walls, a door you open yourself (E) and a real inside on
// every floor, built while you're near. No fading, no being moved: you walk in.
let walkInHooks = null, suppressWalkIn = false;
const walkIns = createWalkIns({ scene, colliders, camBlockers, interactables, playerPos: () => player.position, hooks: () => walkInHooks,
  sweep: (...a) => doorSweep(...a), blocked: by => doorBlocked(by), toast: m => toast(m), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); },
  hourNow: () => (6 + dayTime * 24) % 24, shopOpen, owns: n => !!property?.owns(n), gate: b => houseVisits?.gate(b) || null, makePerson: o => makeHumanoid(o),
  onInside: W => { if (W) currentVenueName = W.name; else if (!inCivicInterior) currentVenueName = null; } });
// the ground storey of a tower becomes real walls: its facade materials, cut to one storey high; the block above starts a storey up
function splitTowerForWalkIn(m, x, z, w, h, d, baseY) {
  const S = WALKIN_STOREY, [side, , , , front] = m.material, cut = src => { const c = src.clone(); for (const k of ['map', 'emissiveMap']) if (src[k]) { c[k] = src[k].clone(); c[k].repeat.y = S / 12; c[k].needsUpdate = true; } glowMats.push(c); return c; };
  const wallSide = cut(side), wallFront = cut(front);
  for (const src of [side, front]) for (const k of ['map', 'emissiveMap']) if (src[k]) { src[k].repeat.y = (h - S) / 12; src[k].offset.y += S / 12; src[k].needsUpdate = true; }
  const oldY = m.position.y; m.geometry = new THREE.BoxGeometry(w, h - S, d); m.position.y = baseY + S + (h - S) / 2;
  for (const c of [...m.children]) { if (c.position.y + oldY < baseY + 0.6) { m.remove(c); continue; } c.position.y -= m.position.y - oldY; }
  return alongX => alongX ? wallFront : wallSide;
}
function addBuilding(x, z, faceX, faceZ) {
  const centreBoost = Math.max(0, 1 - Math.hypot(x, z) / 130);
  const floors = 2 + Math.floor(rand() * rand() * 10 + centreBoost * rand() * 10);
  const tall = floors >= 8;
  const f = facades[tall ? [2, 3, 4][Math.floor(rand() * 3)] : Math.floor(rand() * facades.length)];
  const regional=z>=640&&z<=950;
  const w=8,d=8;
  const firstChild = scene.children.length, firstCollider = colliders.length, firstBlock = planeBlocks.length;
  const walkIn = !suppressWalkIn;
  let top = addTower(x, CURB, z, w, floors * 3, d, f, !walkIn);
  const mainTop = top, wallMat = walkIn ? splitTowerForWalkIn(scene.children[firstChild], x, z, w, floors * 3, d, CURB) : null;

  if (tall && rand() < 0.5) {
    top = addTower(x, top, z, w - 3, (2 + Math.floor(rand() * 4)) * 3, d - 3, f, false);
  } else {
    if (rand() < 0.6) box(1.6, 1, 1.2, x + (rand() - 0.5) * (w - 3), top + 0.5, z + (rand() - 0.5) * (d - 3), 0x9aa0a6, false);
    if (rand() < 0.4) {
      const tank = mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.8, 12), 0x7b6a58);
      tank.position.set(x + (rand() - 0.5) * (w - 3), top + 0.9, z + (rand() - 0.5) * (d - 3));
    }
  }
  if (floors <= 6 && rand() < 0.6) {
    const aw = box(w * 0.7, 0.12, 1.4, x, CURB + 3.2, z + faceZ * (d / 2 + 0.7), AWNING_COLORS[Math.floor(rand() * AWNING_COLORS.length)], false);
    aw.rotation.x = faceZ * 0.18;
  }
  // A real door on the street-facing side — enterable with E, using the same shared
  // interior pocket every civic building already uses (not a unique hand-built
  // interior per building, but a genuinely enterable one rather than a flat wall).
  const doorZ = z + faceZ * (d / 2 - 0.03);
  if (!walkIn) { box(1.5, 2.3, 0.1, x, CURB + 1.15, doorZ, 0x241f1a, false); box(1.7, 0.15, 0.2, x, CURB + 2.35, doorZ, 0x3a332b, false); }   // (a walk-in building's real door goes here instead)
  addCCTV(x + (w / 2 - 0.6) * (faceX || 1), CURB + 3.6, doorZ + faceZ * 0.1, faceZ);   // every building has CCTV
  const kind = pick(['apartment', 'shop', 'office']);
  const name = (kind === 'apartment' ? buildingAddressN + ' Ashford Apartments' : kind === 'shop' ? buildingAddressN + ' High Street Shop' : buildingAddressN + ' Ashford Offices');
  buildingAddressN += rand() < 0.5 ? 2 : 4;
  civicBuildings.push({ type: kind, name, x, z, minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, cctv: true });
  const civicRecord = civicBuildings.at(-1); if (civicRecord) civicRecord.storeys = floors;   // (how many floors it has: its lift goes to all of them)
  if (walkIn) walkIns.add({ b: civicRecord, x, z, w, d, floors, base: CURB, top: mainTop, nx: 0, nz: faceZ || 1, type: kind, name, wallMat });
  // Exterior fire-escape staircase up one side, tall buildings only — a real
  // sloped ramp registered in stairRamps (see groundY) so it's actually climbable,
  // not just decoration.
  if (tall) {
    const side = faceX || pick([-1, 1]);
    const sx = x + side * (w / 2 + 0.5);
    const rz0 = z - d / 2, rz1 = z + d / 2, ry0 = CURB, ry1 = floors * 3;
    for (let s = 0; s <= 20; s++) {
      const t = s / 20, zz = rz0 + t * (rz1 - rz0), yy = ry0 + t * (ry1 - ry0);
      box(1.0, 0.12, (rz1 - rz0) / 20 + 0.15, sx, yy, zz, 0x5c6166, false);
    }
    box(0.08, ry1 - ry0, 0.08, sx - side * 0.5, (ry0 + ry1) / 2, (rz0 + rz1) / 2, 0x4a4f54, false);   // rail post
    stairRamps.push({ x0: sx - 0.6, x1: sx + 0.6, z0: Math.min(rz0, rz1), z1: Math.max(rz0, rz1), y0: ry0, y1: ry1 });
  }
  buildings.push({ x, z, w, d, top, alive: true, meshes: scene.children.slice(firstChild),
                   collider: colliders[firstCollider], extraColliders: colliders.slice(firstCollider + 1), blocks: planeBlocks.slice(firstBlock) });
  if (walkIn) { const rec = buildings.at(-1); Object.defineProperty(civicRecord, 'alive', { get: () => rec.alive, configurable: true, enumerable: false }); }   // a knocked-down building can't be walked into
}
// A small security camera mounted near a building's entrance, slowly panning.
const cctvMat = new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.5 });
const cctvLensMat = new THREE.MeshStandardMaterial({ color: 0x0a0d10, emissive: 0xff2222, emissiveIntensity: 0 });
// Where every CCTV camera is and which side of the street it watches (used for road law: you're
// only fined when a camera, a police patrol or a passer-by actually sees the offence).
const cctvSpots = [];
function addCCTV(x, y, z, faceZ) {
  cctvSpots.push({ x, z, face: faceZ < 0 ? -1 : 1 });
  const g = new THREE.Group();
  const mount = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.3), cctvMat); mount.rotation.x = Math.PI / 2; g.add(mount);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.4), cctvMat); body.position.set(0, -0.02, 0.28); g.add(body);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 10), cctvLensMat);
  lens.rotation.x = Math.PI / 2; lens.position.set(0, -0.02, 0.5); g.add(lens);
  g.position.set(x, y, z);
  g.rotation.y = faceZ < 0 ? 0 : Math.PI;
  const baseY = g.rotation.y, phase = rand() * 10;
  scene.add(g);
  addTask({ dur: 1e9, update: (dt, t) => { g.rotation.y = baseY + Math.sin(t * 0.4 + phase) * 0.5; } });
}

// A destroyed building sinks into the ground in a cloud of dust, hurts everything nearby,
// and leaves rubble before construction officers secure and rebuild the site.
function collapseBuilding(b,criminal=true) {
  if (!b.alive) return;
  if(criminal)reputation.record('destruction');
  const rebuild = reconstruction.begin(b, reconstructionDays);
  b.alive = false;
  const colliderIndex = colliders.indexOf(b.collider);
  if (colliderIndex >= 0) colliders.splice(colliderIndex, 1);
  for(const c of b.extraColliders||[]){const i=colliders.indexOf(c);if(i>=0)colliders.splice(i,1);}
  for (const pb of b.blocks) { const i = planeBlocks.indexOf(pb); if (i >= 0) planeBlocks.splice(i, 1); }
  for (const m of b.meshes) { const i = camBlockers.indexOf(m); if (i >= 0) camBlockers.splice(i, 1); }
  const base = new THREE.Vector3(b.x, CURB, b.z), size = Math.max(b.w, b.d), H = b.top;
  impactFrame(1.5);
  society?.news(`A building came down near ${placeNear(b.x, b.z)}${criminal ? '. Police are looking for whoever did it.' : '.'}`);
  if(criminal)raiseWanted(90);
  hitAround(base, size * 0.9, null, { dmg: 80, kb: 14, up: 8, stun: 2, heavy: true, impact: 1, guardBreak: true,police:!criminal,fromPlayer:criminal }, 60);
  if (!inCar && distXZ(player.position, base) < size) hurtPlayer(30, base, 15, 'Hit by a collapsing building');
  reactBystanders(base, false); // raiseWanted(90) above already covers the crime
  const start = b.meshes.map(m => m.position.clone());
  const fallAccel = 2 * (H + 3) / 16;   // reaches the ground in about 4 seconds
  addTask({ dur: 5, update(dt, t) {
    const drop = Math.min(0.5 * fallAccel * t * t, H + 3);
    b.meshes.forEach((m, i) => {
      m.position.set(start[i].x + (Math.random() - 0.5) * 0.25, start[i].y - drop, start[i].z + (Math.random() - 0.5) * 0.25);
    });
    for (let i = 0; i < 4; i++) {   // dust rolling out from the base
      const edge = new THREE.Vector3(b.x + (Math.random() - 0.5) * b.w, CURB + 0.5, b.z + (Math.random() - 0.5) * b.d);
      const out = new THREE.Vector3(edge.x - b.x, 0.6, edge.z - b.z).normalize().multiplyScalar(4 + Math.random() * 6);
      spawnParticle(edge, out, pick([0x9e9a92, 0x8a857c, 0xb5b0a6]), 0.6 + Math.random() * 0.6, 1.6, -0.5);
    }
    if (Math.random() < 0.7) spawnParticle(new THREE.Vector3(b.x + (Math.random() - 0.5) * b.w, CURB + H - drop, b.z + (Math.random() - 0.5) * b.d),
      randUnit().multiplyScalar(3), pick([0x6d6d6d, 0x8a7d66, 0x444444]), 0.4, 1.2, 15);
    if (distXZ(camera.position, base) < 90) shake = Math.max(shake, 0.3 * (1 - t / 5));
  }, end() {
    b.meshes.forEach(m => { m.visible = false; });
    rebuild.debris.push(scorchMark(base, size * 0.75));
    for (let i = 0; i < 10; i++) {   // charred rubble pile — stays like this forever
      const s = 1.2 + Math.random() * 2.2;
      const r = box(s, s * 0.6, s, b.x + (Math.random() - 0.5) * b.w * 0.8, CURB + s * 0.25, b.z + (Math.random() - 0.5) * b.d * 0.8, pick([0x242321, 0x2e2a26, 0x1c1a18]), false);
      r.rotation.set(Math.random(), Math.random() * 3, Math.random());
      rebuild.debris.push(r);
    }
    burnFor(new THREE.Vector3(b.x, CURB + 1, b.z), 60, Math.max(b.w, b.d) * 0.6);
    reconstruction.secure(b);
  } });
}

const streetSeats = [];
function addBench(x, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, CURB, z);
  g.rotation.y = rotY;
  scene.add(g);
  mesh(new THREE.BoxGeometry(1.8, 0.08, 0.5), woodMatPlain, g).position.y = 0.45;
  mesh(new THREE.BoxGeometry(1.8, 0.4, 0.06), woodMatPlain, g).position.set(0, 0.75, -0.22);
  for (const sx of [-0.8, 0.8]) mesh(new THREE.BoxGeometry(0.06, 0.45, 0.45), 0x333333, g).position.set(sx, 0.22, 0);
  g.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(g);
  const collider = { minX: bounds.min.x, maxX: bounds.max.x, minZ: bounds.min.z, maxZ: bounds.max.z };
  colliders.push(collider);
  streetSeats.push({ x, z, yaw: rotY, seatY: CURB + .49, label: 'Sit on street bench', model: g, collider, health: 60, broken: false, impactTimes: new WeakMap() });
}

// run fn (which builds something) and then remove every trace of it: what it added to the scene and to
// the city's lists. Used to keep the city's random sequence the same when a block is left empty.
function withoutTrace(fn) {
  const lists = [colliders, planeBlocks, camBlockers, civicBuildings, stairRamps, cctvSpots, buildings], lens = lists.map(l => l.length), first = scene.children.length;
  suppressWalkIn = true; try { fn(); } finally { suppressWalkIn = false; }
  for (const o of scene.children.slice(first)) scene.remove(o);   // (geometry may be shared, so it is left to the garbage collector)
  lists.forEach((l, i) => { l.length = lens[i]; });
}
// Fill the city. Cell (0,0) is home, (-1,0) is the park, (1,0) is the training ground,
// (0,-1) and (-1,-1) are houses you can walk into.
const residentialCells = [];
for (let cx = -4; cx < 4; cx++) for (let cz = -4; cz < 4; cz++) {
  if(cz===-3&&[1,2,3].includes(cx)||cx===-4&&cz===2)continue;
  const x0 = cx * 40 + 20, z0 = cz * 40 + 20;
  const isHome = cx === 0 && cz === 0, isPark = cx === -1 && cz === 0, isTraining = cx === 1 && cz === 0;
  const isResidential = cz === -1 && (cx === 0 || cx === -1);
  const isPoliceCell = (cx === 2 && cz === 0) || (cx === -4 && cz === 1) || (cx === 2 && cz === -4);   // downtown police posts — see buildDowntownPolice()
  const isSchoolCell = cx === -2 && cz === 1;   // see buildSchool()
  pavement(x0, z0, isHome || isPark || isResidential ? lawnMat : isTraining ? sandMat : null);
  if (isResidential) residentialCells.push([x0, z0]);
  if (isHome || isPark || isTraining || isResidential || isPoliceCell || isSchoolCell) continue;
  // the block south of the park is the park's second half now (skate park and bike track, home-park.js);
  // its buildings are still "drawn" so the city's random layout everywhere else stays exactly as it was,
  // and then taken away again before anything sees them
  if (cx === -1 && cz === 1) { pavement(x0, z0, lawnMat); for (const [ox, oz] of [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]]) { if (rand() < 0.12) continue; withoutTrace(() => addBuilding(x0 + ox, z0 + oz, Math.sign(ox), Math.sign(oz))); } continue; }
  for (const [ox, oz] of [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]]) {
    if (rand() < 0.12) {   // small plaza instead of a building
      addTree(x0 + ox, z0 + oz, 1.1);
      addBench(x0 + ox + Math.sign(ox) * 3, z0 + oz, Math.sign(ox) > 0 ? -Math.PI / 2 : Math.PI / 2);
      continue;
    }
    addBuilding(x0 + ox, z0 + oz, Math.sign(ox), Math.sign(oz));
  }
}

// =====================================================================
// STREET LAMPS (instanced so hundreds cost almost nothing)
// =====================================================================
const lampSpots = [];
// Poles sit at the inner pavement edge, leaving the curbside walking lane clear.
const LAMP_OFFSETS = [[-9,0],[9,0],[0,-9],[0,9]];
for (let cx = -4; cx < 4; cx++) for (let cz = -4; cz < 4; cz++)
  for (const [ox, oz] of LAMP_OFFSETS) lampSpots.push(new THREE.Vector3(cx * 40 + 20 + ox, 0, cz * 40 + 20 + oz));
// Riverside and the Capital are outside the main town grid and had no lamps at
// all — must be added here, before the InstancedMesh below is sized/built from
// lampSpots.length, or they'd have no mesh instance to actually render.
for (let cx = -2; cx <= 1; cx++) for (let cz = 16; cz <= 18; cz++)
  for (const [ox, oz] of LAMP_OFFSETS) lampSpots.push(new THREE.Vector3(cx * 40 + 20 + ox, 0, cz * 40 + 20 + oz));
for (let cx = 3; cx <= 10; cx++) for (let cz = 17; cz <= 22; cz++)
  for (const [ox, oz] of LAMP_OFFSETS) if (!inRampWay(cx * 40 + 20 + ox, cz * 40 + 20 + oz)) lampSpots.push(new THREE.Vector3(cx * 40 + 20 + ox, 0, cz * 40 + 20 + oz));

// =====================================================================
// TRAFFIC LIGHTS: one set per intersection, cycling red/amber/green. Visual
// only for now — traffic AI doesn't read them yet, so they don't change
// vehicle behavior.
// =====================================================================
const trafficLights = [];
let activeRoadUsers=null;
const junctionControl=createJunctionControl({vehicles:()=>vehicles,pedestrians:()=>[
 ...peds.filter(e=>e.alive&&!e.hidden&&['wander','toStop'].includes(e.ped.state)).map(e=>({position:e.root.position,target:e.ped.target})),
 ...(!inCar?[{position:player.position}]:[])],cycles:()=>activeRoadUsers?.cycles||[],trams:()=>transport?.services.filter(s=>s.name==='Tram')||[]});
const TL_MAT = { red: new THREE.MeshStandardMaterial({ color: 0x2a0a0a, emissive: 0xff2020, emissiveIntensity: 0 }),
  amber: new THREE.MeshStandardMaterial({ color: 0x2a1c0a, emissive: 0xffaa20, emissiveIntensity: 0 }),
  green: new THREE.MeshStandardMaterial({ color: 0x0a2a10, emissive: 0x20ff50, emissiveIntensity: 0 }) };
function addTrafficLight(x, z, faceY,baseY=0,phase=null) {
 const cx=Math.round(x/40)*40,cz=Math.round(z/40)*40,sx=x<cx?-1:1,sz=z<cz?-1:1;if(Math.abs(Math.sin(faceY))>.7){x=cx+sx*13;z=cz+sz*7.4;}else{x=cx+sx*7.4;z=cz+sz*13;}
  const existing=trafficLights.find(t=>Math.abs(t.x-x)<.1&&Math.abs(t.z-z)<.1);if(existing)return existing;
  const axis=Math.abs(Math.sin(faceY))>.7?'x':'z';
  const junction=junctionControl.register(cx,cz,{tram:cz===0&&cx>=0&&cx<=600});
  const signal=makeStreetSignal({scene,makeTex,x,z,y:baseY,rotation:faceY,junction,axis,controller:junctionControl});trafficLights.push(signal);return signal;
}
// A handful of roundabouts instead of light-controlled intersections.
const ROUNDABOUT_CELLS = new Set();
for (let cx = -4; cx <= 4; cx++) for (let cz = -4; cz <= 4; cz++) {
  if (ROUNDABOUT_CELLS.has(cx + ',' + cz)) continue;   // roundabouts replace lights at a few intersections
  for(const [dx,dz,rot]of [[9.5,9.5,Math.PI],[-9.5,-9.5,0],[-9.5,9.5,Math.PI/2],[9.5,-9.5,-Math.PI/2]])addTrafficLight(cx*40+dx,cz*40+dz,rot);
}
for (const key of ROUNDABOUT_CELLS) {
  const [cx, cz] = key.split(',').map(Number);
  const x = cx * 40, z = cz * 40;
  const island = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 0.3, 24), curbMat);
  island.position.set(x, 0.15, z); scene.add(island);
  const grass = new THREE.Mesh(new THREE.CircleGeometry(3, 24), lawnMat);
  grass.rotation.x = -Math.PI / 2; grass.position.set(x, 0.32, z); scene.add(grass);
  addTree(x, z, 1.3,true);
  colliders.push({ minX:x-3.5,maxX:x+3.5,minZ:z-3.5,maxZ:z+3.5,circleX:x,circleZ:z,circleRadius:3.5 });
  const apron=mesh(new THREE.CircleGeometry(9.5,48),0x3a3c40);apron.rotation.x=-Math.PI/2;apron.position.set(x,.17,z);apron.castShadow=false;
}
function updateTrafficLights(dt) {
  junctionControl.update(dt);for(const t of trafficLights)t.update();
}

const poleMat = new THREE.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.6 });
const lanternMat = new THREE.MeshStandardMaterial({ color: 0xfff6e6, emissive: 0xfff0d8, emissiveIntensity: 0 });
// Sized with headroom: the bridge and regionalEnvironment both push more lamp
// spots onto lampSpots *after* this point (addLampSpot() below handles those),
// but an InstancedMesh's capacity is fixed at construction — undersizing it
// here meant those later lamps had no pole/lantern/cap instance at all, so
// they never rendered and breakLamp() silently no-op'd past the real count.
for(const p of lampSpots)if(p.z>=640&&p.z<=950)p.y=p.x>=120?.4:.2;
const LAMP_CAPACITY = lampSpots.length + 600;
const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.09, 4, 6), poleMat, LAMP_CAPACITY);
const lanterns = new THREE.InstancedMesh(new THREE.BoxGeometry(0.32, 0.45, 0.32), lanternMat, LAMP_CAPACITY);
const caps = new THREE.InstancedMesh(new THREE.ConeGeometry(0.32, 0.25, 4), poleMat, LAMP_CAPACITY);
const dummyObj = new THREE.Object3D();
function placeLampInstance(i, p) {
  const baseY=p.y||CURB;
  dummyObj.rotation.set(0, 0, 0);
  dummyObj.position.set(p.x, baseY + 2, p.z); dummyObj.updateMatrix(); poles.setMatrixAt(i, dummyObj.matrix);
  dummyObj.position.y = baseY + 4.2; dummyObj.updateMatrix(); lanterns.setMatrixAt(i, dummyObj.matrix);
  dummyObj.position.y = baseY + 4.55; dummyObj.rotation.y = Math.PI / 4; dummyObj.updateMatrix(); caps.setMatrixAt(i, dummyObj.matrix);
  poles.instanceMatrix.needsUpdate = lanterns.instanceMatrix.needsUpdate = caps.instanceMatrix.needsUpdate = true;
}
// Unused instance slots default to an identity matrix (visible at the world
// origin), not hidden — hide the whole reserved range before placing the
// lamps that actually exist yet.
dummyObj.position.set(0, -500, 0); dummyObj.scale.setScalar(0.0001); dummyObj.updateMatrix();
for (let i = 0; i < LAMP_CAPACITY; i++) { poles.setMatrixAt(i, dummyObj.matrix); lanterns.setMatrixAt(i, dummyObj.matrix); caps.setMatrixAt(i, dummyObj.matrix); }
dummyObj.scale.setScalar(1);
lampSpots.forEach(placeLampInstance);
// Any lamp spot registered after this point (bridge, regionalEnvironment) must
// go through here instead of pushing lampSpots directly, so it actually gets
// a pole/lantern/cap instance and can be broken like any other streetlight.
function addLampSpot(x, y, z) {
  const onBridge=Math.abs(x-BRIDGE_X)<BRIDGE_HALF_W&&z>=BRIDGE_Z0&&z<=BRIDGE_Z1&&Math.abs(y-BRIDGE_Y)<.1;
  if(!onBridge){const safe=roadsidePosition(x,z,11);x=safe.x;z=safe.z;}
  const p = new THREE.Vector3(x,onBridge?y:z>=640&&z<=950?(x>=120?.4:.2):(y||CURB),z);
  const existing=lampSpots.find(q=>q.distanceTo(p)<.5);if(existing)return existing;
  const i = lampSpots.length;
  lampSpots.push(p);
  if (i < LAMP_CAPACITY) placeLampInstance(i, p);
  return p;
}
poles.castShadow = caps.castShadow = true;
scene.add(poles, lanterns, caps);

// Lamps can actually be broken (melee/powers) — see breakLampsNear(), called from
// hitAround(). A broken lamp topples and stops contributing light at night.
const lampBroken = new Array(lampSpots.length).fill(false);
function breakLamp(i) {
  if (lampBroken[i]) return;
  lampBroken[i] = true;
  const p = lampSpots[i];
  dummyObj.rotation.set(0, 0, Math.PI / 2.3);
  dummyObj.position.set(p.x, (p.y||CURB) + 0.3, p.z);
  dummyObj.updateMatrix(); poles.setMatrixAt(i, dummyObj.matrix); poles.instanceMatrix.needsUpdate = true;
  dummyObj.rotation.set(0, 0, 0); dummyObj.scale.setScalar(0); dummyObj.position.set(p.x, -5, p.z);
  dummyObj.updateMatrix();
  lanterns.setMatrixAt(i, dummyObj.matrix); lanterns.instanceMatrix.needsUpdate = true;
  caps.setMatrixAt(i, dummyObj.matrix); caps.instanceMatrix.needsUpdate = true;
  dummyObj.scale.setScalar(1);
  burst(at(p, 4), 14, [0xfff1c9, 0xffc66b, 0x444444], 8, 0.15, 0.4, 6);
  shake = Math.max(shake, 0.15);
}
// An electrician (society.js) puts a broken lamp back up.
function fixLamp(i) { if (!lampBroken[i]) return; lampBroken[i] = false; placeLampInstance(i, lampSpots[i]); }
function breakLampsNear(center, r) {
  for (let i = 0; i < lampSpots.length; i++) {
    if (!lampBroken[i] && distXZ(lampSpots[i], center) < r + 0.6) breakLamp(i);
  }
}

// A small pool of real lights that follows the player to the nearest lamps at night.
const lampLights = [];
for (let i = 0; i < (touchDevice ? 8 : 12); i++) {   // modern LED street lighting: more, brighter, further-reaching
  const l = new THREE.PointLight(0xfff0d8, 0, 26, 1.6);
  scene.add(l);
  lampLights.push(l);
}

// =====================================================================
// PARK
// =====================================================================
const PARK = new THREE.Vector3(-20, 0, 20);
const pathMat = new THREE.MeshStandardMaterial({ color: 0xd9c49a, roughness: 1 });
for (const rot of [0, Math.PI / 2]) {
  const path = mesh(new THREE.PlaneGeometry(2.5, 26), pathMat);
  path.rotation.set(-Math.PI / 2, 0, rot);
  path.position.set(PARK.x, CURB + 0.02, PARK.z);
  path.castShadow = false;
}
const pond = mesh(new THREE.CircleGeometry(4, 32), new THREE.MeshStandardMaterial({ color: 0x2f6f86, roughness: 0.1, metalness: 0.25 }));
pond.castShadow = false;
// the duck pond lies in a hollow: dug below the lawn, banks sloping down to a muddy bed, water filling it to
// below the top of the bank (ponds.js). Wade in and you are swimming (see isSeaWater / waterZones).
const PONDY = -0.3;
digPond(scene, { x: PARK.x + 6.5, z: PARK.z + 6.5, rx: 4, rim: CURB + 0.012, level: PONDY, bed: -1.5, water: pond, materials: [lawnMat, paveMat, roads.material] });
// every tree and flower bed in Ashford Park is a named species with a label (botany.js); the city's random
// numbers are drawn exactly as before, so nothing else in the city moves
const ashBot = makeBotany({ interactables, toast: t => toast(t) }, 'Ashford Park');
{ const ASH_TREES = ['oak', 'cherry', 'beech', 'oak', 'maple', 'cherry', 'birch', 'maple'];
  [[-9, -9], [-5, -11], [-11, -4], [9, -9], [11, -4], [-9, 9], [-4, 11], [10, -3.5]].forEach(([ox, oz], i) => { const key = ASH_TREES[i], t = addTree(PARK.x + ox, PARK.z + oz, 1 + rand() * 0.4, false, key), s = PLANTS[key];
    ashBot.label(t.x, t.z, 2.6, `${s.common} — ${s.botanical}`, `${s.common} (${s.botanical}). Family ${s.family}; ${s.origin}. Grown by Rootstock Nurseries, planted here by Westhaven Parks & Gardens.`); }); }
addBench(PARK.x + 2.5, PARK.z - 4, -Math.PI / 2); ashBot.fixture('PRD', 'BEN', 'WOD.STL', 'Northwood Sawmills', 'Park bench', PARK.x + 2.5, PARK.z - 4);
addBench(PARK.x - 2.5, PARK.z + 4, Math.PI / 2); ashBot.fixture('PRD', 'BEN', 'WOD.STL', 'Northwood Sawmills', 'Park bench', PARK.x - 2.5, PARK.z + 4);
ashBot.fixture('LND', 'PND', 'WAT.MUD', 'Westhaven Builders (lined with Riverbank clay)', 'The duck pond', PARK.x + 6.5, PARK.z + 6.5);

// =====================================================================
// PARK LIFE: flower beds, a duck pond, wandering pets and butterflies, and
// real drowning if you wade into deep water without the Water class.
// =====================================================================
const poolZones = [];   // rectangular swimming pools (see venues.js)
const waterZones = [{ x: PARK.x + 6.5, z: PARK.z + 6.5, r: 4 }]; // ponds — walking in without Water risks drowning
const flowerColors = [0xff6b81, 0xffd166, 0xff9f43, 0xeaff8f, 0xa29bfe];
function addFlowerPatch(x, z, n = 6, key = null) {   // a patch of one named flower (its colour); the random draws are unchanged
  const pl = [];
  for (let i = 0; i < n; i++) {
    const fx = x + (rand() - 0.5) * 2.2, fz = z + (rand() - 0.5) * 2.2, fy = groundY(fx, fz);
    box(0.05, 0.3, 0.05, fx, fy + 0.15, fz, 0x3f8f3a, false);
    const c = pick(flowerColors); mesh(new THREE.ConeGeometry(0.12, 0.18, 6), key ? PLANTS[key].colour : c).position.set(fx, fy + 0.34, fz); pl.push([fx, fz]);
  }
  if (key) ashBot.bed(key, x - 1.1, x + 1.1, z - 1.1, z + 1.1, 'Ashford Park', { plants: pl, every: 99 });
}
[[-7, -2], [7, 2], [-2, 8], [3, -8], [-10, 1]].forEach(([ox, oz], i) => addFlowerPatch(PARK.x + ox, PARK.z + oz, 6, ['geranium', 'marigold', 'nasturtium', 'cosmos', 'petunia'][i]));

const ducks = [];
function addDuck(cx, cz, r) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: pick([0x8d6e3a, 0x5a4a2f, 0xffffff]), roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), bodyMat); body.scale.set(1.3, 0.9, 1); g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), bodyMat); head.position.set(0.22, 0.18, 0); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 6), new THREE.MeshStandardMaterial({ color: 0xff9f1a }));
  beak.rotation.z = Math.PI / 2; beak.position.set(0.32, 0.16, 0); g.add(beak);
  g.position.set(cx, PONDY + 0.05, cz);
  scene.add(g);
  ducks.push({ g, cx, cz, r: r * 0.55, phase: rand() * Math.PI * 2, speed: 0.4 + rand() * 0.3 });
}
for (const z of waterZones) for (let i = 0; i < 3; i++) addDuck(z.x, z.z, z.r);
function updateDucks(dt) {
  for (const d of ducks) {
    d.phase += d.speed * dt;
    const x = d.cx + Math.cos(d.phase) * d.r, z = d.cz + Math.sin(d.phase) * d.r;
    d.g.position.set(x, PONDY + 0.05 + Math.sin(performance.now() / 300 + d.phase) * 0.02, z);
    d.g.rotation.y = -d.phase - Math.PI / 2;
  }
}

const parkPets = [];
function addPet(kind, x, z) {
  const g = new THREE.Group();
  const horse = kind === 'horse', s = horse ? 2.6 : 1;
  const mat = new THREE.MeshStandardMaterial({ color: horse ? pick([0x6b4a2f, 0x2b2017, 0xe8e0d0, 0x4a3524]) : kind === 'dog' ? pick([0xc68a4a, 0x6b4a2f, 0xe8e0d0]) : pick([0x333333, 0xe8e0d0, 0xc68a4a]), roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.14 * s, (kind === 'dog' ? 0.42 : kind === 'cat' ? 0.3 : 0.62) * s, 4, 8), mat);
  body.rotation.z = Math.PI / 2; body.position.y = 0.22 * s; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13 * s, 8, 6), mat);
  head.position.set((kind === 'dog' ? 0.32 : kind === 'cat' ? 0.24 : 0.5) * s, (horse ? 0.4 : 0.26) * s, 0); g.add(head);
  if (horse) {   // mane and tail
    const maneMat = new THREE.MeshStandardMaterial({ color: 0x2b2017, roughness: 0.95 });
    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.28 * s, 0.1 * s, 0.05 * s), maneMat); mane.position.set(0.12 * s, 0.4 * s, 0); g.add(mane);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.02 * s, 0.05 * s, 0.35 * s, 6), maneMat); tail.rotation.z = Math.PI / 2.6; tail.position.set(-0.32 * s, 0.22 * s, 0); g.add(tail);
  }
  for (const side of [-1, 1]) for (const f of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035 * s, 0.035 * s, (horse ? 0.4 : 0.22) * s, 6), mat);
    leg.position.set(f * (kind === 'dog' ? 0.16 : kind === 'cat' ? 0.11 : 0.22) * s, (horse ? 0.2 : 0.1) * s, side * 0.09 * s); g.add(leg);
  }
  const home = new THREE.Vector3(x, CURB, z);
  g.position.copy(home);
  scene.add(g);
  const pet = { kind, g, home, target: home.clone(), speed: (horse ? 1.6 : 0.8) + rand() * 0.5, waitT: rand() * 3, ridden: false, hp: horse ? 60 : 20, alive: true, radius: horse ? 1.2 : 0.4 };
  parkPets.push(pet);
  if (horse) {
    pet.mountInteract = { pos: home.clone(), r: 2, label: 'Ride the horse', action: () => mountHorse(pet) };
    interactables.push(pet.mountInteract);
  }
  return pet;
}
addPet('dog', 25, -26);
addPet('dog', -28, -26);
addPet('dog', 28, 14);
addPet('cat', PARK.x - 8, PARK.z + 3);

// Horses (and the horse riding arena) have been removed from the game. The riding
// code is left in place but nothing can be mounted any more.
function updatePets(dt) {
  for (const a of parkPets) {
    if (!a.alive) continue;
    const p = a.g.position;
    if (a.mountInteract) { a.mountInteract.pos.copy(p); a.mountInteract.label = a.ridden ? 'Dismount' : 'Ride the horse'; }
    if (a.ridden) continue;   // player (or riding()) is driving this one directly
    if(a.owner){
      if(a.owner===player&&(swimming||inCar||transport?.rider)){a.leash.visible=false;a.target.copy(p);continue;}
      a.leash.visible=true;
      if(a.owner!==player){a.ownerPhase=(a.ownerPhase||0)+dt*.2;const next=a.home.clone().add(new THREE.Vector3(Math.sin(a.ownerPhase)*3,0,Math.cos(a.ownerPhase)*2));collide(next,.4);next.y=groundY(next.x,next.z);a.owner.rotation.y=Math.atan2(next.x-a.owner.position.x,next.z-a.owner.position.z);a.owner.position.copy(next);animateHumanoid(a.ownerHuman,null,true,false,true,dt);}
      a.target.copy(a.owner.position).add(new THREE.Vector3(1,0,.7));
      a.leash.geometry.setFromPoints([a.owner.position.clone().add(new THREE.Vector3(0,.9,0)),p.clone().add(new THREE.Vector3(0,.3,0))]);
    }
    if (distXZ(p, a.target) < 0.3) {
      a.waitT -= dt;
      if (!a.owner && a.waitT <= 0) { a.target = a.home.clone().add(new THREE.Vector3((rand() - 0.5) * 8, 0, (rand() - 0.5) * 8)); a.waitT = 2 + rand() * 3; }
    } else {
      const dir = new THREE.Vector3(a.target.x - p.x, 0, a.target.z - p.z).normalize();
      // A companion following the player needs to actually keep up, including
      // sprint/speed-boost — it was using its own fixed (slow) wander speed
      // even while owned, so it dragged behind constantly.
      const chaseSpeed = (a.owner === player) ? Math.max(a.speed, 7 * speedMul()) : a.speed;
      const previous=p.clone();p.addScaledVector(dir,chaseSpeed*dt);if(isSeaWater(p.x,p.z))p.copy(previous);
      a.g.rotation.y = Math.atan2(-dir.z, dir.x);
    }
    collide(p,.2);p.y = groundY(p.x, p.z, p.y);
  }
}

const butterflies = [];
function addButterfly(x, z) {
  const mat = new THREE.MeshBasicMaterial({ color: pick([0xffb6c1, 0xffe66d, 0x74b9ff, 0xffffff]), side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.1, 6), mat);
  scene.add(m);
  butterflies.push({ m, cx: x, cz: z, phase: rand() * 10, h: 0.6 + rand() * 0.4 });
}
// Butterflies now roam several hubs around town, not just the park.
const BUTTERFLY_HUBS = [[PARK.x - 7, PARK.z - 2], [PARK.x + 7, PARK.z + 2], [PARK.x - 2, PARK.z + 8], [PARK.x + 3, PARK.z - 8],
  [30, 14], [60, 40], [-60, 60], [60, -60], [0, -100]];
for (const [ox, oz] of BUTTERFLY_HUBS) addButterfly(ox, oz);
function updateButterflies(dt) {
  for (const b of butterflies) {
    b.phase += dt * 1.5;
    const x = b.cx + Math.sin(b.phase) * 1.4, z = b.cz + Math.sin(b.phase * 1.7) * 1.4;
    const y = groundY(x, z) + b.h + Math.sin(b.phase * 4) * 0.1;
    b.m.position.set(x, y, z);
    b.m.rotation.y = b.phase;
    b.m.rotation.x = Math.sin(b.phase * 6) * 0.6;
  }
}
// Bees buzz tightly around the park's flower beds — quicker, jitterier than butterflies.
const bees = [];
function addBee(x, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshStandardMaterial({ color: 0xf6c80a, roughness: 0.6 }));
  scene.add(m);
  bees.push({ m, cx: x, cz: z, phase: rand() * 10, h: 0.5 + rand() * 0.3 });
}
for (const [ox, oz] of [[-7, -2], [7, 2], [-2, 8], [3, -8], [-10, 1]]) addBee(PARK.x + ox, PARK.z + oz);
function updateBees(dt) {
  for (const b of bees) {
    b.phase += dt * 5;
    const x = b.cx + Math.sin(b.phase) * 0.6 + Math.sin(b.phase * 3.3) * 0.15, z = b.cz + Math.cos(b.phase * 1.3) * 0.6;
    const y = groundY(x, z) + b.h + Math.sin(b.phase * 5) * 0.08;
    b.m.position.set(x, y, z);
  }
}
// Birds circling over town — there was nothing at all flying overhead before.
// Proper birds (sky-life.js): pigeons in the park and squares, seagulls on the beach, sparrows in the
// gardens. They circle, glide down, land, peck and hop about, and scatter when you walk up to them.
const birdLife = createBirds({ scene, groundY: (x, z) => groundY(x, z), canLand: (x, z) => groundY(x, z) > -0.1 && !insideCollider(new THREE.Vector3(x, 0, z)) && !waterZones.some(w => Math.hypot(x - w.x, z - w.z) < w.r + 0.5) });
const birds = birdLife.birds;
birdLife.hub(PARK.x, PARK.z, { kind: 'pigeon', n: 9, r: 16, h: 14, radius: 14 });
birdLife.hub(PARK.x - 4, PARK.z + 6, { kind: 'sparrow', n: 5, r: 9, h: 7, radius: 10 });
for (const [x, z] of [[100, 20], [-100, -60], [60, -120], [-60, 100]]) birdLife.hub(x, z, { kind: 'pigeon', n: 5, r: 14, h: 16, radius: 6 });
for (const x of [90, 150, 200, 260, -260]) birdLife.hub(x, 176, { kind: 'seagull', n: 5, r: 22, h: 18, radius: 9 });
for (const [x, z] of [[531, -808], [420, -935], [300, -660], [470, -945], [290, -1000]]) birdLife.hub(x, z, { kind: x === 290 ? 'sparrow' : 'pigeon', n: 6, r: 15, h: 13, radius: 9 });
function updateBirds(dt) { birdLife.update(dt, player.position); }
// other areas add single birds (regional towns, the highland forest)
function addBird(x, z, h) { birdLife.hub(x, z, { kind: h > 15 ? 'pigeon' : 'sparrow', n: 1, r: 12 + rand() * 10, h, radius: 8 }); }
// Squirrels — small, skittish, dart between a few trees near the park.
const squirrels = [];
function addSquirrel(x, z) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: pick([0x8a5a3a, 0x6b4a2f, 0x5a4530]), roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.16, 4, 6), mat); body.rotation.z = Math.PI / 2; body.position.y = 0.1; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat); head.position.set(0.14, 0.12, 0); g.add(head);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 6), mat); tail.rotation.z = -Math.PI / 2.4; tail.position.set(-0.16, 0.22, 0); g.add(tail);
  g.position.set(x, groundY(x, z), z); scene.add(g);
  squirrels.push({ g, home: new THREE.Vector3(x, 0, z), target: new THREE.Vector3(x, 0, z), waitT: rand() * 3 });
}
for (const [ox, oz] of [[-9, -9], [-5, -11], [9, -9], [-9, 9], [10, -3.5]]) addSquirrel(PARK.x + ox, PARK.z + oz);
function updateSquirrels(dt) {
  for (const s of squirrels) {
    const p = s.g.position;
    if (distXZ(p, s.target) < 0.2) {
      s.waitT -= dt;
      if (s.waitT <= 0) { s.target.set(s.home.x + (rand() - 0.5) * 4, 0, s.home.z + (rand() - 0.5) * 4); s.waitT = 1 + rand() * 3; }
    } else {
      const dir = new THREE.Vector3(s.target.x - p.x, 0, s.target.z - p.z).normalize();
      p.addScaledVector(dir, 3 * dt);
      s.g.rotation.y = Math.atan2(dir.x, dir.z);
    }
    p.y = groundY(p.x, p.z);
  }
}
// A handful of fish breaking the surface in the sea/river.
const fish = [];
function addFish(x, z) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.4, 4), new THREE.MeshStandardMaterial({ color: pick([0x4a7ba6, 0x6b9bc9, 0x8aa6b0]), metalness: 0.4, roughness: 0.4 }));
  m.rotation.x = Math.PI / 2; scene.add(m);
  fish.push({ m, cx: x, cz: z, phase: rand() * 10, r: 3 + rand() * 4 });
}
for (let i = 0; i < 10; i++) addFish((rand() - 0.5) * 200, 207 + rand() * 300); // sea starts at z=187; stay clear of the beach/pier
function updateFish(dt) {
  for (const f of fish) {
    f.phase += dt * 0.6;
    const x = f.cx + Math.cos(f.phase) * f.r, z = f.cz + Math.sin(f.phase) * f.r;
    const surface = Math.sin(performance.now() / 900 + f.phase * 3);
    f.m.visible = surface > 0.5;
    f.m.position.set(x, 0.05, z);
    f.m.rotation.y = -f.phase;
  }
}
function updateParkLife(dt) { updateDucks(dt); updatePets(dt); updateButterflies(dt); updateBees(dt); updateBirds(dt); updateSquirrels(dt); updateFish(dt); }

// =====================================================================
// UTILITY POLES: telecom/power poles with sagging wires along a few streets —
// decorative only, not an electrical system.
// =====================================================================
function addWireRun(poleMat, points) {
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1], mid = a.clone().lerp(b, 0.5); mid.y -= 0.8;
    const curve = new THREE.CatmullRomCurve3([a, mid, b]);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.03, 5, false), poleMat);
    scene.add(wire);
  }
}
{
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x4a3a28, roughness: 0.9 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6 });
  // Poles stand on the pavement edge beside north–south streets (x = -120, -40, 120), mid-block,
  // so the wires run above the street instead of through the buildings.
  for (const x of [-120, -40, 120]) {
    const tops = [], px = x + 6.6;
    for (let z = -140; z <= 140; z += 40) {
      box(0.18, 7, 0.18, px, 3.5, z, poleMat, false);
      box(2.4, 0.12, 0.12, px - 0.9, 6.6, z, poleMat, false);
      tops.push(new THREE.Vector3(px - 2, 6.6, z), new THREE.Vector3(px + 0.1, 6.6, z));
    }
    const left = tops.filter((_, i) => i % 2 === 0), right = tops.filter((_, i) => i % 2 === 1);
    addWireRun(wireMat, left); addWireRun(wireMat, right);
  }
}

// =====================================================================
// TRAINING GROUND (sand arena with a fence and a sign)
// =====================================================================
// The fenced training-arena shell is gone (replaced by a real runway just
// south of here) but TRAIN itself, the combat dummies and the special-ability
// claim point below all still live at this spot — those aren't cosmetic.
const TRAIN = new THREE.Vector3(60, CURB, 20);

// =====================================================================
// ASHFORD CHAPEL: two storeys, a real walk-in building (open door, not a
// civic pocket interior) — pews facing the altar, a staircase up to the
// choir loft, and an organ for worship.
// =====================================================================
(function buildChapel() {
  const x = TRAIN.x, z = TRAIN.z, w = 18, d = 22, h1 = 4.6, h2 = 3.6;   // fits inside its block, clear of the pavement edge and the corner traffic lights
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xcfc3a8, roughness: 0.9 });
  const roofC = new THREE.MeshStandardMaterial({ color: 0x4a3a30, roughness: 0.85 });
  const woodC = new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.8 });
  // Ground floor walls — open door on the south (+z) face.
  box(w, h1, 0.4, x, h1 / 2, z - d / 2, stoneMat); camBlockers.push(box(w, h1, 0.4, x, h1 / 2, z - d / 2, stoneMat));
  camBlockers.push(box(0.4, h1, d, x - w / 2, h1 / 2, z, stoneMat));
  camBlockers.push(box(0.4, h1, d, x + w / 2, h1 / 2, z, stoneMat));
  camBlockers.push(box((w - 4.5) / 2, h1, 0.4, x - (w + 4.5) / 4, h1 / 2, z + d / 2, stoneMat));
  camBlockers.push(box((w - 4.5) / 2, h1, 0.4, x + (w + 4.5) / 4, h1 / 2, z + d / 2, stoneMat));
  // Thin wall-only colliders (not a filled footprint) so the inside is actually walkable.
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2 - 0.2, maxZ: z - d / 2 + 0.2 },
    { minX: x - w / 2 - 0.2, maxX: x - w / 2 + 0.2, minZ: z - d / 2, maxZ: z + d / 2 },
    { minX: x + w / 2 - 0.2, maxX: x + w / 2 + 0.2, minZ: z - d / 2, maxZ: z + d / 2 },
    { minX: x - w / 2, maxX: x - 2.25, minZ: z + d / 2 - 0.2, maxZ: z + d / 2 + 0.2 },
    { minX: x + 2.25, maxX: x + w / 2, minZ: z + d / 2 - 0.2, maxZ: z + d / 2 + 0.2 });
  // Second storey (choir loft) — only the back third, open over the main hall.
  const loftDepth = 8, loftZ = z - d / 2 + loftDepth / 2 + 1;
  box(w - 1, 0.3, loftDepth, x, h1 + 0.15, loftZ, woodC, false);
  camBlockers.push(box(w, h2, 0.3, x, h1 + h2 / 2, z - d / 2, stoneMat));
  camBlockers.push(box(0.3, h2, loftDepth + 1, x - w / 2, h1 + h2 / 2, loftZ, stoneMat));
  camBlockers.push(box(0.3, h2, loftDepth + 1, x + w / 2, h1 + h2 / 2, loftZ, stoneMat));
  const roof = box(w + 1, 0.3, d + 1, x, h1 + h2 + 0.15, z, roofC, false); camBlockers.push(roof);
  planeBlocks.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, top: h1 + 0.3 },
    { minX: x - w / 2, maxX: x + w / 2, minZ: loftZ - loftDepth / 2, maxZ: loftZ + loftDepth / 2, top: h1 + h2 + 0.45 });
  // Staircase up to the loft, along the east wall.
  for (let s = 0; s < 14; s++) box(2, 0.12, 0.9, x + w / 2 - 1.3, 0.2 + s * 0.33, z - d / 2 + 2 + s * 0.6, woodC, false);
  box(0.12, h1, 0.12, x + w / 2 - 2.3, h1 / 2, z - d / 2 + 2, woodC, false);
  // Cross on the roof peak, out front above the door.
  box(0.2, 1.8, 0.2, x, h1 + h2 + 1, z - d / 2, 0xe8e2cf, false);
  box(0.9, 0.2, 0.2, x, h1 + h2 + 1.4, z - d / 2, 0xe8e2cf, false);
  signboard('ASHFORD CHAPEL', x, h1 + h2 + 2.4, z + d / 2 + 0.5, 12, '#2a2516');
  // Pews facing the altar (north end), aisle down the middle.
  for (let row = 0; row < 5; row++) for (const side of [-1, 1]) {
    const pz = z - d / 2 + 4 + row * 2.6;
    box(5, 0.9, 0.5, x + side * 3.6, 0.45, pz, woodC, false);
    box(5, 0.5, 0.12, x + side * 3.6, 0.85, pz - 0.2, woodC, false);
  }
  // Altar + organ up in the loft.
  box(3, 1, 1.2, x, 0.5, z - d / 2 + 1.5, 0xe8e2cf, false);
  box(2.4, 1.6, 1, x, h1 + 0.8, loftZ + loftDepth / 2 - 1, 0x3a2a1a, false);   // organ body
  for (let p = -5; p <= 5; p++) box(0.14, 1 + Math.abs(p) * 0.08, 0.14, x + p * 0.2, h1 + 1.9 + Math.abs(p) * 0.04, loftZ + loftDepth / 2 - 1.5, 0xc8b878, false);   // pipes
  sitSpots.push({ x, z: loftZ + loftDepth / 2 - 2.3, yaw: Math.PI, seatY: h1 + 0.75, label: 'Sit at the organ' });
})();

// =====================================================================
// HOME RUNWAY: a short strip just south of the old training ground, for the
// plane parked near home. Outside the main block grid (|z| > 160) so it
// doesn't collide with any street/building there.
// =====================================================================
const RUNWAY = new THREE.Vector3(TRAIN.x, 0, 200);
{
  const len = 90, w = 11;
  box(w, 0.08, len, RUNWAY.x, 0.04, RUNWAY.z, 0x3a3c40, false);
  for (const side of [-1, 1]) box(0.3, 0.1, len, RUNWAY.x + side * w / 2, 0.09, RUNWAY.z, 0xe8e8e8, false);
  for (let z = RUNWAY.z - len / 2 + 4; z < RUNWAY.z + len / 2; z += 10) box(0.3, 0.1, 5, RUNWAY.x, 0.09, z, 0xe6c24a, false);
  signboard('HOME RUNWAY', RUNWAY.x, 2.4, RUNWAY.z - len / 2 - 2, 10, '#2a2f33');
}

// =====================================================================
// HOME (Sims-style house; the roof hides when you walk inside)
// =====================================================================
// Your home is in Cinder Row, the slum on the edge of Poison Land (slum.js): everyone but the admin starts out broke.
const HOME = { ...SLUM_HOME };
const HOME_Y = SLUM_HOME_Y;   // your flat is on the top floor of a three-storey tenement (the floors below are other tenants')
const wallMat = new THREE.MeshStandardMaterial({ color: 0xb3a68f, roughness: 0.95 });   // dingy, stained render (a run-down house in Cinder Row)
const WALL_Y = CURB + 1.5;
// Real windows in the outside walls (see windows.js): glass you can see through from inside, and they open.
const winSys = createWindows({ scene, interactables, glowMats });
// The outside walls of a house laid out like house-rooms.js: front wall at `front` (with the door gap
// u -1..1), `dir` pointing to the back. Window spots match the rooms (living, bedroom, kitchen sink, bathroom).
function houseShell(cx, front, dir, W, D, wm, y0 = CURB) {
  const hw = W / 2, mid = D / 2, back = front + dir * D, b0 = mid + 0.05;
  const solid = (x0, x1, z0, z1) => colliders.push({ minX: Math.min(x0, x1), maxX: Math.max(x0, x1), minZ: Math.min(z0, z1), maxZ: Math.max(z0, z1) });
  const wall = (ax, az, bx, bz, inward, holes) => { winSys.wall({ ax, az, bx, bz, y: y0, h: 3, t: 0.3, mat: wm, inward, holes }); solid(ax - (ax === bx ? 0.15 : 0), bx + (ax === bx ? 0.15 : 0), az - (az === bz ? 0.15 : 0), bz + (az === bz ? 0.15 : 0)); };
  const fw = Math.min(1.6, hw - 1.9);
  wall(cx - hw - 0.15, front, cx - 1, front, [0, dir], [{ at: (hw - 1) / 2 + 0.15, w: fw, sill: 1.0, h: 1.2 }]);     // front, living room
  wall(cx + 1, front, cx + hw + 0.15, front, [0, dir], [{ at: (hw - 1) / 2, w: fw, sill: 1.0, h: 1.2 }]);                  // front, kitchen
  wall(cx - hw, front, cx - hw, back, [1, 0], [{ at: mid / 2, w: 1.5, sill: 1.0, h: 1.2 }, { at: mid + 2.6, w: 1.3, sill: 1.05, h: 1.15 }]);   // living + bedroom side
  wall(cx + hw, front, cx + hw, back, [-1, 0], [{ at: 1.4, w: 1.0, sill: 1.05, h: 0.95 }, { at: b0 + 0.5, w: 0.6, sill: 1.6, h: 0.7, frosted: true }]);   // kitchen sink, bathroom
  wall(cx - hw - 0.15, back, cx + hw + 0.15, back, [0, -dir], [{ at: (-hw + 0.05 - 1) / 2 + hw + 0.15, w: 1.2, sill: 1.15, h: 1.1 }]);   // bedroom, over the bed
}
const homeCol0 = colliders.length, homeObj0 = scene.children.length;   // everything from here to the furniture is up on the top floor
houseShell(HOME.x, HOME.minZ, 1, HOME.maxX - HOME.minX, HOME.maxZ - HOME.minZ, wallMat, HOME_Y);
box(2, 0.8, 0.3, HOME.x, HOME_Y + 2.45, HOME.minZ, wallMat, false); // above door
// A real front door in the doorway: E opens and closes it, and it's solid when shut.
// Two leaves that open OUT onto the balcony (opening inwards, one wide leaf went straight into the hallway walls).
const homeDoor = new THREE.Group(); homeDoor.position.set(HOME.x - 1, HOME_Y, HOME.minZ - 0.06); scene.add(homeDoor);
const homeDoorR = new THREE.Group(); homeDoorR.position.set(HOME.x + 1, HOME_Y, HOME.minZ - 0.06); scene.add(homeDoorR);
{ const knobM = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.3 });
  for (const [g, s] of [[homeDoor, 1], [homeDoorR, -1]]) { const panel = mesh(new THREE.BoxGeometry(0.97, 2.18, 0.07), 0x6b3f22, g); panel.position.set(s * 0.5, 1.1, 0);
    for (const y of [0.55, 1.55]) mesh(new THREE.BoxGeometry(0.72, 0.75, 0.09), 0x5a3320, g).position.set(s * 0.5, y, 0);
    const knob = mesh(new THREE.SphereGeometry(0.05, 10, 8), knobM, g); knob.position.set(s * 0.88, 1.05, -0.06); g.name = 'home door'; }
  box(2.3, 0.12, 0.4, HOME.x, HOME_Y + 2.1, HOME.minZ, 0xf0ece2, false); }
const homeDoorCollider = { minX: HOME.x - 1, maxX: HOME.x + 1, minZ: HOME.minZ - 0.12, maxZ: HOME.minZ + 0.12 };
colliders.push(homeDoorCollider);
let homeDoorOpen = false;
// Your front door: open or close it, and lock it with your key (inside or out). Nobody breaks in, but a locked door
// is locked: people who come round have to knock.
let homeLocked = false;
interactables.push({ pos: new THREE.Vector3(HOME.x, HOME_Y, HOME.minZ), r: 2.2, title: 'Your front door', label: 'Your front door', actions: () => {
  const padlocked = !homeDoorOpen && rent?.lockedOut() && !houseAt(player.position);
  if (padlocked) return [{ label: 'Padlocked by the landlord', run: () => toggleHomeDoor() }];
  return [
    { label: homeDoorOpen ? 'Close the door' : 'Open the door', disabled: !homeDoorOpen && homeLocked, note: !homeDoorOpen && homeLocked ? 'Unlock it first' : null, run: () => toggleHomeDoor() },
    ...(homeDoorOpen ? [] : [{ label: homeLocked ? 'Unlock it' : 'Lock it', run: () => { homeLocked = !homeLocked; toast(homeLocked ? '🔒 You turn the key. Locked.' : '🔓 You unlock the door.'); } }]),
  ];
} });
function toggleHomeDoor() {
  if (!homeDoorOpen && rent?.lockedOut() && !houseAt(player.position)) return toast(`🔒 ${'Mr Kassim'} padlocked your door. Pay him the ${rent.owing()} gold you owe (he's outside Flat 1, downstairs).`);
  homeDoorOpen = !homeDoorOpen;
  const i = colliders.indexOf(homeDoorCollider);
  if (homeDoorOpen && i >= 0) colliders.splice(i, 1); else if (!homeDoorOpen && i < 0) colliders.push(homeDoorCollider);
}
// Front garden gates: a double gate across the driveway (wide enough for the car) and a small
// gate on the path. They swing open when you, or your car, come up to them.
const homeGates = [];
if (false) { const iron = new THREE.MeshStandardMaterial({ color: 0x1f2326, metalness: 0.6, roughness: 0.4 });   // (no gates or driveway in Cinder Row: you have no car)
  const drive = mesh(new THREE.PlaneGeometry(3.8, 9), new THREE.MeshStandardMaterial({ color: 0x6f6a62, roughness: 0.95 })); drive.rotation.x = -Math.PI / 2; drive.position.set(12.6, CURB + 0.03, 12.6); drive.castShadow = false;
  const gateLeaf = (hx, w, dir) => { const g = new THREE.Group(); g.position.set(hx, CURB, 11); scene.add(g);
    for (const y of [0.15, 0.95]) mesh(new THREE.BoxGeometry(w, 0.07, 0.07), iron, g).position.set(dir * w / 2, y, 0);
    for (let k = 0; k <= Math.round(w / 0.18); k++) mesh(new THREE.BoxGeometry(0.04, 1.05, 0.04), iron, g).position.set(dir * k * w / Math.round(w / 0.18), 0.55, 0);
    return g; };
  for (const x of [10.55, 14.65]) box(0.3, 1.3, 0.3, x, CURB + 0.65, 11, 0x8a8478);
  const drive2 = { leaves: [gateLeaf(10.7, 1.92, 1), gateLeaf(14.5, 1.92, -1)], centre: new THREE.Vector3(12.6, 0, 11), car: true, collider: { minX: 10.7, maxX: 14.5, minZ: 10.85, maxZ: 11.15 }, open: 0 };
  const path = { leaves: [gateLeaf(18.75, 2.5, 1)], centre: new THREE.Vector3(20, 0, 11), car: false, collider: { minX: 18.75, maxX: 21.25, minZ: 10.85, maxZ: 11.15 }, open: 0 };
  for (const g of [drive2, path]) { colliders.push(g.collider); homeGates.push(g); } }
function updateHomeGates(dt) {
  for (const g of homeGates) {
    const who = inCar && driving ? driving.group.position : player.position;
    const near = distXZ(who, g.centre) < (inCar ? (g.car ? 9 : 0) : 3.2) || (g.car && distXZ(myCar.group.position, g.centre) < 3.5 && Math.abs(myCar.speed) > 0.5);
    g.open += clamp((near ? 1 : 0) - g.open, -dt * 1.2, dt * 1.2);
    g.leaves.forEach((l, i) => { l.rotation.y = (i === 0 ? -1 : 1) * g.open * 1.5; });
    const solid = g.open < 0.7, i = colliders.indexOf(g.collider);
    if (solid && i < 0) colliders.push(g.collider); else if (!solid && i >= 0) colliders.splice(i, 1);
  }
}
function updateHomeDoor(dt) {
  updateHomeGates(dt); homeDoor.rotation.y += ((homeDoorOpen ? Math.PI / 2 * 0.95 : 0) - homeDoor.rotation.y) * Math.min(1, dt * 6); homeDoorR.rotation.y += ((homeDoorOpen ? -Math.PI / 2 * 0.95 : 0) - homeDoorR.rotation.y) * Math.min(1, dt * 6);
  for (const d of houseFrontDoors) { const want = d.open ? d.swing : 0, cur = d.door.rotation.y; if (Math.abs(want - cur) <= 0.001) continue;
    const step = cur + (want - cur) * Math.min(1, dt * 6), p = d.door.position;
    const r = doorSweep(p.x, p.z, 1, 0, 1.96, cur, step);   // the leaf runs along +x from its hinge
    d.door.rotation.y = r.angle; if (r.by && distXZ(player.position, p) < 4) doorBlocked(r.by); } }

const houseWindowMat = new THREE.MeshStandardMaterial({ color: 0x8fb3cc, roughness: 0.1, emissive: 0xffd58a, emissiveIntensity: 0 });
glowMats.push(houseWindowMat);

const floor = mesh(new THREE.PlaneGeometry(HOME.maxX - HOME.minX - 0.3, HOME.maxZ - HOME.minZ - 0.3), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x9c8f7c, roughness: 0.85 }));   // worn, stained boards
floor.rotation.x = -Math.PI / 2;
floor.position.set(HOME.x, HOME_Y + 0.02, HOME.z);
floor.castShadow = false;

// a flat, rusty tin roof, sloping a little for the rain (it hides while you're inside, like any house roof)
const houseRoof = new THREE.Mesh(new THREE.BoxGeometry(HOME.maxX - HOME.minX + 0.7, 0.1, HOME.maxZ - HOME.minZ + 0.7), new THREE.MeshStandardMaterial({ color: 0x8a6b55, roughness: 0.75, metalness: 0.3 }));
houseRoof.position.set(HOME.x, HOME_Y + 3.08, HOME.z); houseRoof.rotation.x = -0.05;
houseRoof.castShadow = houseRoof.receiveShadow = true;
scene.add(houseRoof);
const homeDesign=detailHome({scene,box,makeTex,home:HOME,curb:CURB,wallMat,roof:houseRoof,glowMats,yard:false});

// A dirt path from the lane to the front door.
const doorPathStartZ = SLUM_HOME_YARD.minZ;
const doorPathEndZ = HOME.minZ;
const doorPath = mesh(new THREE.PlaneGeometry(2, doorPathEndZ - doorPathStartZ), homeDesign.pathMaterial);
doorPath.rotation.x = -Math.PI / 2;
doorPath.position.set(HOME.x, CURB + 0.02, (doorPathStartZ + doorPathEndZ) / 2);
doorPath.castShadow = false;

// Furniture: proper rooms (hallway, living room, bedroom, kitchen, bathroom, storage) — see house-rooms.js
const F_Y = CURB;
let kitchen = null, chores = null;
const homeRooms = furnishHouse({ makeTex, floorMaterial, scene, colliders, sitSpots, interactables, sweep: (...a) => doorSweep(...a), blocked: by => doorBlocked(by), chore: (k, o) => doChore(k, o), kitchen: () => kitchen, sleep: () => rent?.lockedOut() ? toast('🔒 The landlord padlocked your flat. Pay the rent first.') : sleep(), rest: (n, msg) => { stats.energy = clamp(stats.energy + n, 0, 100); toast(msg); }, toast: m => toast(m) },
  { cx: HOME.x, front: HOME.minZ, dir: 1, W: HOME.maxX - HOME.minX, D: HOME.maxZ - HOME.minZ, y: HOME_Y, sideWindows: [(HOME.maxZ - HOME.minZ) * 0.3, (HOME.maxZ - HOME.minZ) * 0.75] });
for (const c of colliders.slice(homeCol0)) if (!c.baseYAt) c.baseYAt = () => HOME_Y;
// The bathroom mirror reflects for real: a mirror surface drawn from the other side of the glass. It only draws
// when you're (or the camera is) in the bathroom, so it costs nothing anywhere else.
// It is cracked from top to bottom, as in the story: the two halves of the glass sit a hair out of line with each other,
// so they don't show quite the same picture.
const CRACKED = { ...Reflector.ReflectorShader, name: 'CrackedMirror',
  vertexShader: Reflector.ReflectorShader.vertexShader.replace('varying vec4 vUv;', 'varying vec4 vUv; varying vec2 vAt;').replace('vUv = textureMatrix', 'vAt = position.xy; vUv = textureMatrix'),
  fragmentShader: Reflector.ReflectorShader.fragmentShader.replace('varying vec4 vUv;', `varying vec4 vUv; varying vec2 vAt;
    float zig( float t ) { return abs( fract( t ) - .5 ) * 2. - .5; }
    float crackAt( float y ) { return .004 + .06 * y + .022 * zig( y * 3.1 + .2 ) + .011 * zig( y * 9.7 ) + .004 * zig( y * 27. ); }`)
    .replace('vec4 base = texture2DProj( tDiffuse, vUv );', `float off = vAt.x - crackAt( vAt.y ), side = sign( off );
      float branch = side > 0. ? abs( vAt.y - .1 - .5 * off - .02 * zig( off * 11. ) ) + step( .17, off ) : abs( vAt.y + .09 - .7 * off - .02 * zig( off * 13. ) ) + step( .13, - off );
      float line = min( abs( off ), branch * 1.5 );
      vec4 base = texture2DProj( tDiffuse, vUv + vec4( side * .011, side * .016, 0., 0. ) * vUv.w );
      base.rgb = mix( base.rgb, vec3( .05 ), ( 1. - smoothstep( .0008, .0019, line ) ) * .8 ); base.rgb = mix( base.rgb, vec3( .95 ), ( 1. - smoothstep( .0002, .0007, abs( line - .0014 ) ) ) * .55 );`) };
const homeMirror = (() => { const m = homeRooms.mirror; if (!m) return null; const r = new Reflector(new THREE.PlaneGeometry(m.w, m.h), { textureWidth: 1024, textureHeight: 1024, color: 0xc4ccd0, clipBias: 0.003, shader: CRACKED }); r.position.set(m.x, m.y, m.z); r.rotation.y = Math.atan2(m.facing.x, m.facing.z); r.visible = false; scene.add(r); return r; })();
{ const bb = new THREE.Box3(); for (const o of scene.children.slice(homeObj0)) o.traverse(m => { if (!m.isMesh) return; bb.setFromObject(m); const h = bb.max.y - bb.min.y, t = Math.min(bb.max.x - bb.min.x, bb.max.z - bb.min.z); if (h > 2 && t < 0.45 && !camBlockers.includes(m)) camBlockers.push(m); }); }   // the flat's walls keep the camera inside   // the flat's walls, doors and furniture only block you up on the top floor
const houseRoomList = [homeRooms];

const houseLight = new THREE.PointLight(0xffe2b0, 6, 12, 2);
houseLight.position.set(HOME.x, HOME_Y + 2.7, HOME.z);
scene.add(houseLight);

// Garden trees in the corners, kept clear of the driveway (x 10.7–14.5) and the front path; placed
// exactly (not nudged to the roadside, which once pushed one onto the driveway in front of the gate).
// (no garden trees: the yard in Cinder Row is bare dirt)

// =====================================================================
// MORE HOUSES (walk in through the door; the roof hides while you're inside)
// =====================================================================
const houses = [{ roof: houseRoof, minX: HOME.minX, maxX: HOME.maxX, minZ: HOME.minZ, maxZ: HOME.maxZ, rooms: homeRooms.rooms }];
// Things inside a house (TV, bed, fridge, couch, stools...) only work from inside that house —
// never from the garden, the street or round the back through the wall.
const houseAt = (p, pad = 0) => houses.find(h => p.x > h.minX - pad && p.x < h.maxX + pad && p.z > h.minZ - pad && p.z < h.maxZ + pad) || null;
const indoorArea = it => { if (it.indoor === undefined) it.indoor = houseAt(it.pos || it, -0.15); return it.indoor; };
// ...and from the same room: you can't work the living-room TV from the bedroom through the wall.
const roomIn = (p, h, pad = 0) => h?.rooms?.find(r => p.x > r.minX - pad && p.x < r.maxX + pad && p.z > r.minZ - pad && p.z < r.maxZ + pad) || null;
const roomAt = p => roomIn(p, houseAt(p, -0.05));
const usableFromHere = it => { const h = indoorArea(it); if (!h) return true; if (houseAt(player.position, -0.05) !== h) return false;
  if (it.room === undefined) it.room = roomIn(it.pos || it, h, -0.02); if (!it.room) return true;   // doors and things in doorways work from either side
  return roomIn(player.position, h, 0.1) === it.room; };
const HOUSE_COLORS = [[0xf6e3c5, 0x8e3b2f], [0xdfe8ef, 0x34495e], [0xf3d6d6, 0x6d2e46], [0xe3f1df, 0x4b6a3a]];
// Unified sit system: any real seat (house couches, bus stop benches, the civic
// interior's chair) registers here as {x,z,yaw}. One proximity check + one E
// handler covers all of them, instead of a separate one-off per location.
sitSpots.push(...streetSeats);
// A hinged door can only swing until its leaf meets someone (you or anyone else): given the hinge
// (hx, hz), the leaf's closed direction (cx, cz), its length and the angle it is at and wants to reach
// (rotation.y sense), returns how far it can actually go and who is in the way (null if nobody).
function doorSweep(hx, hz, cx, cz, len, cur, want) {
  if (Math.abs(want - cur) < 1e-4) return { angle: want, by: null };
  const dir = Math.sign(want - cur), base = Math.atan2(cx, cz);
  let angle = want, by = null;
  const bodies = [{ p: player.position, r: 0.32, me: true }];
  for (const e of enemies) if (!e.dead && e.root) bodies.push({ p: e.root.position, r: e.radius || 0.35 });
  for (const b of bodies) {
    if (Math.abs(b.p.y - player.position.y) > 3 && !b.me) continue;
    const dx = b.p.x - hx, dz = b.p.z - hz, d = Math.hypot(dx, dz);
    if (d > len + b.r || d < 0.2) continue;
    let th = Math.atan2(dx, dz) - base; th = Math.atan2(Math.sin(th), Math.cos(th));
    const half = Math.asin(Math.min(1, b.r / d)), stop = th - dir * half;
    if ((stop - cur) * dir > -0.02 && (stop - angle) * dir < 0) { angle = (stop - cur) * dir > 0 ? stop : cur; by = b; }
  }
  return { angle, by };
}
let doorBlockToastAt = 0;
function doorBlocked(by) {
  if (!by || performance.now() - doorBlockToastAt < 3000) return;
  doorBlockToastAt = performance.now();
  toast(by.me ? "You're in the door's way. Step back so it can swing." : 'Something is blocking the door.');
}
const houseFrontDoors = [];
function buildHouse(x0, z0, face, cellZ, wallColor, roofColor) {
  const W = 10, D = 8;
  const wm = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.9 });
  const front = z0 + face * D / 2, back = z0 - face * D / 2;
  houseShell(x0, front, -face, W, D, wm);
  box(2, 0.8, 0.3, x0, CURB + 2.6, front, wm, false);
  // a front door: shut by default (so passers-by don't wander in); E opens it
  { const door = new THREE.Group(); door.position.set(x0 - 1, CURB, front); scene.add(door);
    const panel = mesh(new THREE.BoxGeometry(1.96, 2.18, 0.08), 0x6b3f22, door); panel.position.set(0.99, 1.1, 0);
    for (const y of [0.55, 1.55]) mesh(new THREE.BoxGeometry(1.5, 0.75, 0.1), 0x5a3320, door).position.set(0.99, y, 0);
    const knob = mesh(new THREE.SphereGeometry(0.06, 10, 8), 0xd4af37, door); knob.position.set(1.75, 1.05, face * 0.08);
    const col = { minX: x0 - 1, maxX: x0 + 1, minZ: front - 0.12, maxZ: front + 0.12 }; colliders.push(col);
    const d = { door, col, open: false, t: 0, swing: Math.PI / 2 * face }; houseFrontDoors.push(d);
    interactables.push({ pos: new THREE.Vector3(x0, CURB, front), r: 2.0, get label() { return d.open ? 'Close the front door' : 'Open the front door'; }, action: () => {
      d.open = !d.open; const i = colliders.indexOf(col); if (d.open && i >= 0) colliders.splice(i, 1); else if (!d.open && i < 0) colliders.push(col); } }); }
  const fl = mesh(new THREE.PlaneGeometry(W - 0.3, D - 0.3), new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.7 }));
  fl.rotation.x = -Math.PI / 2;
  fl.position.set(x0, CURB + 0.02, z0);
  fl.castShadow = false;

  const shape = new THREE.Shape([new THREE.Vector2(-D / 2 - 0.6, 0), new THREE.Vector2(D / 2 + 0.6, 0), new THREE.Vector2(0, 2)]);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: W + 0.6, bevelEnabled: false });
  geo.translate(0, 0, -(W + 0.6) / 2);
  geo.rotateY(Math.PI / 2);
  const roof = new THREE.Mesh(geo, [wm, new THREE.MeshStandardMaterial({ map: roofTex, color: roofColor, roughness: 0.9 })]);
  roof.position.set(x0, CURB + 3, z0);
  roof.castShadow = roof.receiveShadow = true;
  scene.add(roof);

  // Rooms and furniture (face = direction from the back wall towards the door)
  houseRoomList.push(furnishHouse({ makeTex, floorMaterial, scene, colliders, sitSpots, interactables, sweep: (...a) => doorSweep(...a), blocked: by => doorBlocked(by), chore: (k, o) => doChore(k, o), kitchen: () => kitchen, sleep: () => sleep(), rest: (n, msg) => { stats.energy = clamp(stats.energy + n, 0, 100); toast(msg); }, toast: m => toast(m) },
    { cx: x0, front, dir: -face, W, D, y: CURB, sideWindows: [D / 4, D * 3 / 4] }));

  const lawnEdge = cellZ + face * 13;
  const path = mesh(new THREE.PlaneGeometry(1.8, Math.abs(lawnEdge - front)), pathMat);
  path.rotation.x = -Math.PI / 2;
  path.position.set(x0, CURB + 0.02, (front + lawnEdge) / 2);
  path.castShadow = false;

  houses.push({ roof, minX: x0 - W / 2, maxX: x0 + W / 2, minZ: Math.min(front, back), maxZ: Math.max(front, back), rooms: houseRoomList[houseRoomList.length - 1].rooms });
}
residentialCells.forEach(([cx, cz], i) => {
  for (const s of [-1, 1]) {
    const [wall, roofC] = HOUSE_COLORS[(i * 2 + (s + 1) / 2) % HOUSE_COLORS.length];
    buildHouse(cx + s * 5.2, cz + 4, 1, cz, wall, roofC);   // both houses stay on the lawn, off the pavement (block land is ±10)
    addTree(cx + s * 9, cz - 9, 1.1);
  }
});

// =====================================================================
// UI HELPERS (toasts, floating numbers, labels, callouts, combo)
// =====================================================================
const $ = id => document.getElementById(id);
let toastTimer;
// On phones and tablets, keyboard hints in messages become the matching on-screen buttons.
const TOUCH_HINTS = [
  [/Press E \(or (the )?action button\)/g, 'Tap Interact'], [/press E \(or (the )?action button\)/g, 'tap Interact'], [/\bE \(or (the )?action button\)/g, 'Interact'],
  [/\bPress E\b/g, 'Tap Interact'], [/\bpress E\b/g, 'tap Interact'], [/\bE at the rack\b/g, 'Interact at the rack'], [/\bUse E\b/g, 'Use Interact'],
  [/Press J to take it off/g, 'Tap 🦾 to take it off'], [/\bJ to take it off\b/g, '🦾 to take it off'],
  [/\(V to turn it off\)/g, '(tap 🔦 to turn it off)'], [/[Pp]ress Y\b/g, 'tap 🚕'],
  [/Space climbs, Shift descends, W\/S fly forward\/back, A\/D turn/g, 'Climb goes up, Descend goes down, stick forward/back to fly, left/right to turn'],
  [/Space to climb, Shift to descend, W\/S to fly, A\/D to turn/g, 'Climb goes up, Descend goes down, stick forward/back to fly, left/right to turn'],
  [/Q\/R barrel roll in flight\. W\/S throttle · A\/D turn · Space climb · Shift dive\./g, 'Roll buttons barrel-roll · stick up/down is throttle · left/right turns · Climb and Descend pitch.'],
  [/\bHold S\b/g, 'Hold ▼'], [/\bhold S\b/g, 'hold ▼'], [/\bW to go forward\b/g, '▲ to go forward'],
];
const touchText = text => { if (!touchDevice || typeof text !== 'string') return text; for (const [a, b] of TOUCH_HINTS) text = text.replace(a, b); return text; };
// Nothing from the game pops up during the opening film: messages wait until it ends (the last few are
// shown then, one after another) and big banners (BUILDING DESTROYED, combos...) are skipped.
const inFilm = () => document.body.classList.contains('cinema');
const heldToasts = [];
function releaseHeldToasts() { const list = heldToasts.splice(0); list.forEach((t, i) => setTimeout(() => toast(t), 900 + i * 3800)); }
// Messages on the screen are only answers to what you just did (pressed a key, clicked, tapped). Anything else the
// game wants to tell you (it got dark, you're hungry, a delivery arrived, an achievement) goes to the Info Hub on
// your phone instead, and the phone button shows how many are waiting. The System's messages always show.
let lastInputAt = -1e9; const notices = []; let unreadNotices = 0;
const MOVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'Space']);
addEventListener('keydown', e => { if (!e.repeat && !MOVE_KEYS.has(e.code)) lastInputAt = performance.now(); }, true);
for (const ev of ['mousedown', 'touchstart', 'click']) addEventListener(ev, () => { lastInputAt = performance.now(); }, true);
function noticeBadge() { let ph = null; try { ph = phone; } catch { }   // (not created yet early in loading)
  if (ph?.badge) return ph.badge(); const b = document.getElementById('phoneBtn'); if (b) b.dataset.unread = unreadNotices ? `ℹ️ ${unreadNotices}` : ''; }   // the phone button says which app has something new
function toast(text) {
  if (talkCapture) { talkCapture(text); return; }   // (someone talking to you: it goes in the talk box)
  try { if (snackShop?.talking && snackShop.echo(text)) return; } catch { }   // talking to someone: what they say shows in the talk box
  if (!/\[SYSTEM\]/.test(String(text)) && performance.now() - lastInputAt > 1500) {   // not an answer to something you just did: to the Info Hub
    notices.unshift({ text: String(text), time: (() => { try { const h = (dayTime * 24 + 6) % 24; return String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(h % 1 * 60)).padStart(2, '0'); } catch { return ''; } })() }); if (notices.length > 120) notices.length = 120; unreadNotices++; noticeBadge(); return; }
  if (inFilm()) { if (!heldToasts.includes(text)) { heldToasts.push(text); if (heldToasts.length > 3) heldToasts.shift(); } return; }
  if (soloMode && /\[SYSTEM\]/.test(text)) systemVoice?.speak(String(text).replace(/^.*?\[SYSTEM\]\s*/, ''));   // the System says its messages out loud
  text = touchText(text);
  $('toast').textContent = text;
  $('toast').style.opacity = 1;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').style.opacity = 0, Math.min(7000, 2200 + String(text).length * 30));   // long messages stay up long enough to read
}

const _proj = new THREE.Vector3();
function toScreen(pos) {
  _proj.copy(pos).project(camera);
  if (_proj.z > 1) return null;
  return { x: (_proj.x + 1) / 2 * innerWidth, y: (1 - _proj.y) / 2 * innerHeight };
}

const pops = [];
// Floating numbers over people: only the damage YOU deal is shown. Everything else (damage you take, blocks, K.O.,
// gold, resets...) stays off the screen.
function popText(pos, text, cls = '', mine = false) {
  if (!mine) return;
  const el = document.createElement('div');
  el.className = 'pop ' + cls;
  el.textContent = text;
  document.body.appendChild(el);
  pops.push({ el, pos: pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.8, 0, (Math.random() - 0.5) * 0.8)), t: 0 });
}
function updatePops(dt) {
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i];
    p.t += dt;
    p.pos.y += dt * 1.4;
    const s = toScreen(p.pos);
    if (s) { p.el.style.left = s.x + 'px'; p.el.style.top = s.y + 'px'; p.el.style.display = ''; } else p.el.style.display = 'none';
    const scale = p.t < 0.08 ? 1.7 - p.t / 0.08 * 0.7 : 1;
    p.el.style.transform = `translate(-50%, -50%) scale(${scale})`;
    p.el.style.opacity = 1 - Math.max(0, (p.t - 0.5) / 0.4);
    if (p.t > 0.9) { p.el.remove(); pops.splice(i, 1); }
  }
}

function makeLabel(name, withGuard) {
  const el = document.createElement('div');
  el.className = 'label3d';
  el.innerHTML = `<div>${name}</div><div class="lb"><div class="lhp"></div></div>` + (withGuard ? '<div class="lb"><div class="lg"></div></div>' : '');
  document.body.appendChild(el);
  return { el, hp: el.querySelector('.lhp'), guard: el.querySelector('.lg') };
}

// the nearest named place to a spot, for news reports
function placeNear(x, z) { let best = null, bd = Infinity; for (const d of townPlaces?.destinations || []) { const q = (d.x - x) ** 2 + (d.z - z) ** 2; if (q < bd) { bd = q; best = d.name; } } return best || 'Ashford'; }
let calloutTimer;
function callout(text, color, big = false) {
  if (inFilm()) return;
  const el = $('callout');
  el.textContent = text;
  el.style.color = '#' + new THREE.Color(color).getHexString();
  el.className = big ? 'big' : '';
  void el.offsetWidth;   // restart the transition
  el.classList.add('show');
  clearTimeout(calloutTimer);
  calloutTimer = setTimeout(() => el.classList.remove('show'), big ? 1500 : 900);
}
function letterbox(on) { $('lbTop').style.height = $('lbBot').style.height = on ? '12vh' : '0'; }

const combo = { count: 0, dmg: 0, t: 0 };
function registerCombo(dmg) {
  combo.count++; combo.dmg += dmg; combo.t = 1.8;
  $('combo').querySelector('.hits').textContent = combo.count + (combo.count === 1 ? ' HIT' : ' HITS');
  $('combo').querySelector('.dmg').textContent = Math.round(combo.dmg) + ' DMG';
  $('combo').style.opacity = 1;
}

// =====================================================================
// FX: particles, timed effects, impact frames, speed lines
// =====================================================================
const particles = [];
const particleGeo = new THREE.BoxGeometry(1, 1, 1);
const particleMats = {};
const particleMat = c => particleMats[c] ||= new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
function spawnParticle(pos, vel, color, size, life, gravity = 0) {
  if (particles.length > 700) return;
  const m = new THREE.Mesh(particleGeo, particleMat(color));
  m.position.copy(pos);
  m.scale.setScalar(size);
  m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
  scene.add(m);
  particles.push({ m, vel, life, max: life, size, gravity });
}
function burst(pos, n, colors, speed, size, life, gravity = 10, up = 0) {
  for (let i = 0; i < n; i++) {
    const v = randUnit().multiplyScalar(speed * (0.4 + Math.random() * 0.6));
    v.y += up;
    spawnParticle(pos, v, pick(colors), size * (0.6 + Math.random() * 0.8), life * (0.6 + Math.random() * 0.7), gravity);
  }
}
function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    p.vel.y -= p.gravity * dt;
    p.m.position.addScaledVector(p.vel, dt);
    p.m.rotation.x += dt * 5;
    p.m.scale.setScalar(Math.max(0.001, p.size * (p.life / p.max)));
    if (p.life <= 0) { scene.remove(p.m); particles.splice(i, 1); }
  }
}

// Tasks: anything that runs for a while (effects, tornadoes...). update(dt, t, task), end(task)
function addTask(t) { tasks.push(Object.assign({ t: 0 }, t)); }
function updateTasks(dt) {
  for (let i = tasks.length - 1; i >= 0; i--) {
    const k = tasks[i];
    k.t += dt;
    k.update?.(dt, k.t, k);
    if (k.t >= k.dur) { tasks.splice(i, 1); k.end?.(k); }
  }
}
function disposeObj(o) {
  scene.remove(o);
  o.traverse(c => { if (c.isMesh) { c.geometry.dispose(); c.material.dispose(); } });
}
const fxMat = (color, opacity = 1, additive = true) => new THREE.MeshBasicMaterial({
  color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
  blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false,
});
function fxRing(pos, color, size, dur = 0.45) {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48), fxMat(color));
  m.rotation.x = -Math.PI / 2;
  m.position.set(pos.x, pos.y + 0.15, pos.z);
  scene.add(m);
  addTask({ dur, update: (dt, t) => { const k = t / dur; m.scale.setScalar(0.5 + k * size); m.material.opacity = 1 - k; }, end: () => disposeObj(m) });
}
function fxSphere(pos, color, radius, dur = 0.35) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), fxMat(color, 0.8));
  m.position.copy(pos);
  scene.add(m);
  addTask({ dur, update: (dt, t) => { const k = t / dur; m.scale.setScalar(0.2 + Math.sqrt(k) * radius); m.material.opacity = 0.8 * (1 - k); }, end: () => disposeObj(m) });
}
function fxPillar(pos, color, radius, height, dur = 0.5) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.2, height, 24, 1, true), fxMat(color, 0.9));
  m.position.set(pos.x, pos.y + height / 2, pos.z);
  scene.add(m);
  addTask({ dur, update: (dt, t) => {
    const k = t / dur;
    m.scale.set(1 + k * 0.6, Math.min(1, k * 5), 1 + k * 0.6);
    m.position.y = pos.y + height / 2 * Math.min(1, k * 5);
    m.material.opacity = 0.9 * (1 - k);
  }, end: () => disposeObj(m) });
}
function fxCrater(pos, r) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), fxMat(0x1a1410, 0.55, false));
  m.rotation.x = -Math.PI / 2;
  m.position.set(pos.x, groundY(pos.x, pos.z) + 0.04, pos.z);
  scene.add(m);
  addTask({ dur: 3, update: (dt, t) => { m.material.opacity = 0.55 * (1 - t / 3); }, end: () => disposeObj(m) });
  roadWear?.blast(pos, r);   // explosions break up the road
}
// Permanent scorch decal left behind by fire/explosions — never disposed, stays forever.
function scorchMark(pos, r) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 20), fxMat(0x100d0a, 0.7, false));
  m.rotation.x = -Math.PI / 2;
  m.rotation.z = Math.random() * Math.PI;
  m.position.set(pos.x, groundY(pos.x, pos.z) + 0.03, pos.z);
  scene.add(m);
  return m;
}
// Sustained fire/smoke plume that slowly dies down but leaves the scorch mark behind for good.
// Active fires firefighters can respond to and put out early.
const activeFires = [];
function burnFor(pos, dur, spread = 1) {
  const fire = { pos, claimed: false, task: null };
  const task = { dur, update: (dt, t) => {
    const k = t / dur, intensity = 1 - k * 0.7; // flames die down but don't fully vanish till the end
    if (Math.random() < intensity) spawnParticle(
      new THREE.Vector3(pos.x + (Math.random() - 0.5) * spread, pos.y + 0.3, pos.z + (Math.random() - 0.5) * spread),
      new THREE.Vector3((Math.random() - 0.5) * 0.6, 2.5 + Math.random() * 2, (Math.random() - 0.5) * 0.6),
      pick([0xff7a2f, 0xffb347, 0x3d3d3d]), 0.35 + Math.random() * 0.3, 1.5, intensity > 0.3 ? -0.6 : 2);
    if (Math.random() < 0.4 * intensity) spawnParticle(
      new THREE.Vector3(pos.x + (Math.random() - 0.5) * spread * 1.4, pos.y + 0.5, pos.z + (Math.random() - 0.5) * spread * 1.4),
      new THREE.Vector3((Math.random() - 0.5), 3 + Math.random() * 2.5, (Math.random() - 0.5)), pick([0x555555, 0x3d3d3d]), 0.5, 2.5, -0.3);
  }, end: () => { const i = activeFires.indexOf(fire); if (i >= 0) activeFires.splice(i, 1); } };
  fire.task = task;
  activeFires.push(fire);
  addTask(task);
}
function fxSwoosh(pos, dir, color, flip) {
  const g = new THREE.Group();
  g.position.copy(pos);
  g.rotation.y = Math.atan2(dir.x, dir.z);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.05, 6, 24, Math.PI), fxMat(color));
  arc.rotation.set(Math.PI / 2, 0, flip ? 0.4 : -0.4);
  g.add(arc);
  scene.add(g);
  addTask({ dur: 0.16, update: (dt, t) => { arc.material.opacity = 1 - t / 0.16; g.scale.setScalar(1 + t * 2); }, end: () => disposeObj(g) });
}

// Impact frames: hit-stop + black/white inverted flash + speed lines + screen shake
let hitStop = 0, shake = 0, linesT = 0, linesDark = false;
let impactTimers = [];
// Impact frames (inverted black/white flash, freeze, speed lines, big shake) are
// removed from the game entirely. Callers are kept so gameplay is unchanged; this
// deliberately does nothing.
function impactFrame(power = 1) {}
let linesFrame = 0;
function drawSpeedLines(dt) {
  linesT -= dt;
  if (linesT <= 0) { if (linesFrame) { g2.clearRect(0, 0, fx2d.width, fx2d.height); linesFrame = 0; } return; }
  if (linesFrame++ % 2) return;   // jitter every other frame
  const W = fx2d.width, H = fx2d.height, cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2;
  g2.clearRect(0, 0, W, H);
  g2.fillStyle = linesDark ? 'rgba(0,0,0,.9)' : 'rgba(255,255,255,.85)';
  for (let i = 0; i < 80; i++) {
    const a = Math.random() * Math.PI * 2, w = 0.004 + Math.random() * 0.012, inner = R * (0.42 + Math.random() * 0.4);
    g2.beginPath();
    g2.moveTo(cx + Math.cos(a - w) * R * 1.1, cy + Math.sin(a - w) * R * 1.1);
    g2.lineTo(cx + Math.cos(a + w) * R * 1.1, cy + Math.sin(a + w) * R * 1.1);
    g2.lineTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    g2.fill();
  }
}

// =====================================================================
// HUMANOID MODEL + ANIMATION (shared by the player and the dummies)
// =====================================================================
const stdMat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 });
// Real human bodies for everyone near the camera (people.js); the figures below stay as the far-away
// stand-ins and for heroes and monsters. Residents bring their own look (looks.js).
let seatedResidents = null;
const people = createPeople({
  camera: () => camera,
  lookOf: h => { if (h.citizen) return h.citizen; if (!society) return null; if (h.pedE === undefined) h.pedE = peds.find(e => e.h === h) || null; return h.pedE ? society.citizenOf(h.pedE) : null; },
  babyOf: c => seatedResidents?.babyOf(c) || null,
  budget: () => Math.round(({ low: 10, medium: 18, high: 28, ultra: 40 }[gfxQuality] ?? 18) * (matchMedia('(pointer: coarse)').matches ? .7 : 1) * optimiser.crowd),
  near: () => ({ low: 45, medium: 70, high: 95, ultra: 125 }[gfxQuality] ?? 70) * (0.6 + 0.4 * optimiser.crowd),   // how far away people still have real bodies
});
// The people nearest the camera get real human bodies (people.js): ordinary slim builds in everyday clothes.
// Further away, and for heroes and monsters, the simple figures stand in. (false switches the real bodies off.)
const REAL_BODIES = true;
function makeHumanoid(opts) {
  // people who get real bodies close up wear the slim, plain version of the simple figure further away, so the
  // change at a distance is hard to see (same build, same clothes, no cartoon face)
  const h = makeHumanoidFigure(REAL_BODIES && opts.real !== false ? { ...opts, slim: true } : opts);
  if (REAL_BODIES && opts.real !== false) people.adopt(h, opts);
  return h;
}
function makeHumanoidFigure({ outfit, hair, skin = 0xffdcc0, pants = 0x2d3142, shoes = 0x1b1b2f, handScale = 1, child = false, slim = false }) {
  const root = new THREE.Group();
  scene.add(root);
  const rig = new THREE.Group();
  rig.scale.setScalar(child ? 0.56 : 0.9);   // children are a bit over half an adult's height
  root.add(rig);
  const mats = { outfit: stdMat(outfit), hair: stdMat(hair), skin: stdMat(skin), pants: stdMat(pants), dark: stdMat(shoes) };

  if (slim) return slimFigure(root, rig, mats, child);
  mesh(new THREE.CapsuleGeometry(0.21, 0.4, 4, 12), mats.outfit, rig).position.y = 1.27;
  mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.08, 14), 0x3b2a1e, rig).position.y = 1.02;
  // Face: the old hair sphere (0.265) was bigger than the head itself (0.24) and
  // wrapped almost all the way around it, which read as an animal mask/hood rather
  // than hair. Shrunk to sit just on top/back of the head, and added eyebrows + a
  // mouth so there's an actual face instead of two dots on a blank sphere.
  mesh(new THREE.SphereGeometry(0.19, 18, 12), mats.skin, rig).position.y = 1.82;
  mesh(new THREE.SphereGeometry(0.18, 18, 12), mats.hair, rig).position.set(0, 1.9, -0.06);
  mesh(new THREE.BoxGeometry(0.27, 0.06, 0.09), mats.hair, rig).position.set(0, 1.98, 0.08);
  for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.024, 8, 6), mats.dark, rig).position.set(s * 0.064, 1.84, 0.177);
  for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.06, 0.012, 0.018), mats.hair, rig).position.set(s * 0.064, 1.885, 0.166);
  mesh(new THREE.BoxGeometry(0.075, 0.014, 0.018), mats.dark, rig).position.set(0, 1.75, 0.168);

  function limb(x, y, len, radius, mat, endMat, endGeo) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, 0);
    rig.add(pivot);
    mesh(new THREE.CapsuleGeometry(radius, len, 4, 8), mat, pivot).position.y = -len / 2 - radius;
    const end = mesh(endGeo, endMat, pivot);
    end.position.y = -len - radius * 2;
    return { pivot, end };
  }
  // Faces +z, so the right side is -x.
  const legL = limb(0.12, 0.98, 0.6, 0.09, mats.pants, mats.dark, new THREE.BoxGeometry(0.16, 0.1, 0.26));
  const legR = limb(-0.12, 0.98, 0.6, 0.09, mats.pants, mats.dark, new THREE.BoxGeometry(0.16, 0.1, 0.26));
  legL.end.position.z = legR.end.position.z = 0.04;
  const armL = limb(0.34, 1.48, 0.42, 0.07, mats.outfit, mats.skin, new THREE.SphereGeometry(0.07 * handScale, 10, 8));
  const armR = limb(-0.34, 1.48, 0.42, 0.07, mats.outfit, mats.skin, new THREE.SphereGeometry(0.07 * handScale, 10, 8));
  return { root, rig, legL, legR, armL, armR, mats, flashMats: Object.values(mats), phase: 0 };
}

// The far-away look of a real person: an ordinary slim build in the same clothes, shoulders narrower than the
// hero figure, a plain head with hair and no drawn-on face (from a distance a face is a skin-coloured oval).
const SLIM = {
  chest: new THREE.CapsuleGeometry(0.16, 0.36, 4, 10), hips: new THREE.CapsuleGeometry(0.15, 0.08, 4, 10), neck: new THREE.CylinderGeometry(0.055, 0.06, 0.12, 8),
  head: new THREE.SphereGeometry(0.115, 14, 10).scale(1, 1.2, 1.05), hair: new THREE.SphereGeometry(0.12, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55).scale(1, 1.15, 1.08),
  arm: new THREE.CapsuleGeometry(0.048, 0.5, 4, 8), leg: new THREE.CapsuleGeometry(0.07, 0.68, 4, 8), hand: new THREE.SphereGeometry(0.045, 8, 6), shoe: new THREE.BoxGeometry(0.1, 0.07, 0.24),
};
function slimFigure(root, rig, mats, child) {
  // (the rig is .9 scale, so these sizes are about 10% bigger than the real body's)
  mesh(SLIM.chest, mats.outfit, rig).position.y = 1.33;
  mesh(SLIM.hips, mats.pants, rig).position.y = 1.03;
  mesh(SLIM.neck, mats.skin, rig).position.y = 1.67;
  mesh(SLIM.head, mats.skin, rig).position.y = 1.84;
  mesh(SLIM.hair, mats.hair, rig).position.set(0, 1.875, -0.012);
  function limb(x, y, len, geo, mat, endMat, endGeo) {
    const pivot = new THREE.Group(); pivot.position.set(x, y, 0); rig.add(pivot);
    mesh(geo, mat, pivot).position.y = -len / 2;
    const end = mesh(endGeo, endMat, pivot); end.position.y = -len - 0.04;
    return { pivot, end };
  }
  const legL = limb(0.085, 1.0, 0.86, SLIM.leg, mats.pants, mats.dark, SLIM.shoe), legR = limb(-0.085, 1.0, 0.86, SLIM.leg, mats.pants, mats.dark, SLIM.shoe);
  legL.end.position.z = legR.end.position.z = 0.04;
  const armL = limb(0.22, 1.56, 0.6, SLIM.arm, mats.outfit, mats.skin, SLIM.hand), armR = limb(-0.22, 1.56, 0.6, SLIM.arm, mats.outfit, mats.skin, SLIM.hand);
  return { root, rig, legL, legR, armL, armR, mats, flashMats: Object.values(mats), phase: 0, slim: true };
}

// Poses: arm [x, z] rotations and leg x rotations. Arm x of -PI/2 points forward, -PI points up.
const POSES = {
  dash:     { aL: [0.9, 0.25],  aR: [0.9, -0.25], lL: -0.4, lR: 0.7 },
  punchL:   { aL: [-1.6, -0.1], aR: [0.3, -0.1],  lL: 0.3,  lR: -0.3 },
  punchR:   { aL: [0.3, 0.1],   aR: [-1.6, 0.1],  lL: -0.3, lR: 0.3 },
  pick:     { aL: [-0.85, -0.15], aR: [-1.05, 0.12], lL: 0, lR: 0 },   // working a lock with both hands
  uppercut: { aL: [0.4, 0.2],   aR: [-3.0, 0],    lL: 0.5,  lR: -0.6 },
  cast:     { aL: [-1.5, -0.25], aR: [-1.5, 0.25], lL: 0.2, lR: -0.2 },
  slam:     { aL: [-2.9, 0.3],  aR: [-2.9, -0.3], lL: 0.6,  lR: 0.6 },
  charge:   { aL: [-0.4, 1.3],  aR: [-0.4, -1.3], lL: 0.1,  lR: -0.1 },
  block:    { aL: [-1.5, -0.7], aR: [-1.5, 0.7],  lL: 0.15, lR: -0.15 },
  windup:   { aL: [-1.2, 0.1],  aR: [0.8, -0.3],  lL: 0.3,  lR: -0.4 },
  stunned:  { aL: [0.3, 0.6],   aR: [0.3, -0.6],  lL: 0.1,  lR: -0.1 },
  sit:      { aL: [-0.15, 0.08], aR: [0.15, -0.08], lL: -1.35, lR: -1.35 }, // negative = forward (see comment above); positive bent them backward, hidden behind the torso
  phone:    { aL: [0.2, 0.1],   aR: [-2.3, 0.1],  lL: 0.1,  lR: -0.1 }, // recording or calling for help
  cpr:      { aL: [-1.1, 0.05], aR: [-1.1, -0.05], lL: -1.0, lR: -0.15 }, // kneeling over an injured bystander
};
const NO_AIM = new Set(['sit', 'phone', 'cpr', 'swim']);   // moves the body's own clips already show
let playerHolding = () => false;                            // (set once the sword and gun exist)
function animateHumanoid(h, pose, moving, sprinting, grounded, dt) {
  if (h.realOpts) people.want(h, pose, moving, sprinting, grounded);
  // your real body's arms follow fighting moves, and the right arm follows a held sword or gun
  if (h.realOpts?.always) h.realAim = pose && !NO_AIM.has(pose) ? 'both' : playerHolding() ? 'right' : null;
  else if (h.realOpts) h.realAim = pose === 'punchL' || pose === 'punchR' ? 'both' : null;   // (and a resident's, when they throw a punch)
  const k = 1 - Math.exp(-22 * dt);
  h.phase += (moving ? (sprinting ? 14 : 9) : 0) * dt;
  const sw = moving && grounded && !pose ? Math.sin(h.phase) * (sprinting ? 0.9 : 0.6) : 0;
  const P = POSES[pose] || {
    aL: [-sw * 0.8, 0.08], aR: [sw * 0.8 - 0.2, -0.08],
    lL: grounded ? sw : 0.4, lR: grounded ? -sw : -0.5,
  };
  h.armL.pivot.rotation.x = lerp(h.armL.pivot.rotation.x, P.aL[0], k);
  h.armL.pivot.rotation.z = lerp(h.armL.pivot.rotation.z, P.aL[1], k);
  h.armR.pivot.rotation.x = lerp(h.armR.pivot.rotation.x, P.aR[0], k);
  h.armR.pivot.rotation.z = lerp(h.armR.pivot.rotation.z, P.aR[1], k);
  h.legL.pivot.rotation.x = lerp(h.legL.pivot.rotation.x, P.lL, k);
  h.legR.pivot.rotation.x = lerp(h.legR.pivot.rotation.x, P.lR, k);
  h.rig.position.y = moving && grounded && !pose ? Math.abs(Math.sin(h.phase)) * 0.05 : 0;
  // Phones: a call ('phone' pose) holds it to the ear; scrolling (h.usingPhone) holds it in front.
  const call = pose === 'phone', scroll = !pose && h.usingPhone;
  if (call || scroll) {
    h.armR.pivot.rotation.x = lerp(h.armR.pivot.rotation.x, call ? -2.5 : -1.15, k);
    h.armR.pivot.rotation.z = lerp(h.armR.pivot.rotation.z, call ? 0.55 : 0.32, k);
    if (!h.phone) {
      h.phone = new THREE.Group();
      const body = new THREE.Mesh(PHONE_GEO, PHONE_MAT); h.phone.add(body);
      const scr = new THREE.Mesh(PHONE_SCREEN_GEO, PHONE_SCREEN_MAT[(Math.random() * PHONE_SCREEN_MAT.length) | 0]); scr.position.z = 0.012; h.phone.add(scr);
      h.phone.position.set(0, -0.06, 0.06); h.phone.rotation.x = -0.6;
      h.armR.end.add(h.phone);
    }
    h.phone.visible = true;
  } else if (h.phone) h.phone.visible = false;
}
const PHONE_GEO = new THREE.BoxGeometry(0.075, 0.15, 0.018);
const PHONE_SCREEN_GEO = new THREE.PlaneGeometry(0.064, 0.13);
const PHONE_MAT = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.4, metalness: 0.4 });
const PHONE_SCREEN_MAT = [0x7fd4ff, 0xffffff, 0xffc2e2, 0xa8ffcf].map(c => new THREE.MeshBasicMaterial({ color: c }));

// =====================================================================
// CHARACTERS
// =====================================================================
const characters = [
  {
    name: 'Ember (Pyro)', color: 0xd63a2f, hair: 0x4a1c14, fx: 0xff5a1f, jump: 9, cds: [0, 0, 0, 0],
    skills: [
      { name: 'Flame Dash', icon: '🔥', cd: 5, dmg: '14', desc: 'Dash through enemies in a trail of fire, popping them up.', run: emberDash },
      { name: 'Rising Blaze', icon: '☄️', cd: 7, dmg: '18', desc: 'Fiery uppercut that launches enemies sky-high. Breaks guard.', run: emberUppercut },
      { name: 'Fireball Barrage', icon: '💥', cd: 8, dmg: '3 × 11', desc: 'Throw three exploding fireballs where you aim.', run: emberFireballs },
      { name: 'Meteor Slam', icon: '🌋', cd: 10, dmg: '30', desc: 'Leap into the air and crash down like a meteor. Breaks guard.', run: emberMeteor },
    ],
    ult: { name: 'Inferno Awakening', icon: '👹', dmg: '60', desc: 'Cinematic fire explosion, then +30% damage for 10 seconds.', run: emberUlt },
  },
  {
    name: 'Gale (Anemo)', color: 0x1fa58a, hair: 0xe9edf2, fx: 0x9fffe6, jump: 12, cds: [0, 0, 0, 0],
    skills: [
      { name: 'Gale Step', icon: '💨', cd: 4, dmg: '10', desc: 'Blink forward on the wind, knocking enemies into the air.', run: galeStep },
      { name: 'Cyclone', icon: '🌪️', cd: 9, dmg: '4/tick + 12', desc: 'Summon a tornado that pulls enemies in, lifts them, then bursts.', run: galeCyclone },
      { name: 'Wind Blades', icon: '🍃', cd: 6, dmg: '5 × 9', desc: 'Fire a fan of five piercing wind crescents.', run: galeBlades },
      { name: 'Sky Breaker', icon: '⚡', cd: 11, dmg: '10 + 28', desc: 'Launch everyone nearby into the sky, then dive-bomb them. Breaks guard.', run: galeSky },
    ],
    ult: { name: 'Tempest Sovereign', icon: '🌀', dmg: '6/tick + 40', desc: 'Cinematic giant tornado that drags in everything around you.', run: galeUlt },
  },
  {
    name: 'Tide (Hydro)', color: 0x2a7ab8, hair: 0x0c2f4a, fx: 0x5fc9f3, jump: 9, cds: [0, 0, 0, 0],
    skills: [
      { name: 'Tide Dash', icon: '🌊', cd: 5, dmg: '14', desc: 'Dash through enemies in a rush of water, pulling them along.', run: tideDash },
      { name: 'Geyser Burst', icon: '⛲', cd: 7, dmg: '18', desc: 'Erupting geyser launches enemies skyward. Breaks guard.', run: tideGeyser },
      { name: 'Water Jet Barrage', icon: '💦', cd: 8, dmg: '3 × 11', desc: 'Fire three piercing jets of pressurized water where you aim.', run: tideJets },
      { name: 'Tsunami Slam', icon: '🌀', cd: 10, dmg: '30', desc: 'Leap and crash down in a wave of water. Breaks guard.', run: tideTsunami },
    ],
    ult: { name: 'Tidal Sovereign', icon: '🌊', dmg: '60', desc: 'Cinematic tidal explosion, then +30% damage for 10 seconds.', run: tideUlt },
  },
  {
    name: 'Terra (Geo)', color: 0x8a6a46, hair: 0x3a2b1a, fx: 0xb8a88a, jump: 8, cds: [0, 0, 0, 0],
    skills: [
      { name: 'Boulder Charge', icon: '🪨', cd: 5, dmg: '15', desc: 'Charge through enemies like a rolling boulder.', run: terraCharge },
      { name: 'Stone Fist', icon: '👊', cd: 7, dmg: '19', desc: 'Earthen uppercut that launches enemies skyward. Breaks guard.', run: terraFist },
      { name: 'Rock Barrage', icon: '🌑', cd: 8, dmg: '3 × 12', desc: 'Hurl three heavy stones where you aim.', run: terraBarrage },
      { name: 'Ground Pound', icon: '⛰️', cd: 10, dmg: '32', desc: 'Leap and slam down with crushing force. Breaks guard.', run: terraPound },
    ],
    ult: { name: 'Terra Sovereign', icon: '🗿', dmg: '62', desc: 'Cinematic earthquake explosion, then +30% damage for 10 seconds.', run: terraUlt },
  },
  {   // The Mythic Blood power. In Story Mode you are its holder: it wakes in you the moment the System switches on
      // (awakenBlood), and its skills unlock as you level. Nobody can pick it as a class.
      // (same clothes and hair as before it woke: you are the same person in the mirror)
    name: 'Blood', color: 0x3a4250, hair: 0x2b1d14, fx: 0xc8102e, jump: 9, cds: [0, 0, 0, 0], unlock: [1, 3, 4, 6], ultLevel: 10,
    skills: [
      { name: 'Blood Whip', icon: '🩸', cd: 3, dmg: '10', desc: 'Lash with a whip of your own blood. Costs a little health.', run: bloodWhip },
      { name: 'Blood Blade', icon: '🗡️', cd: 5, dmg: '16', desc: 'Form a blade from your blood and cut forward. Breaks guard.', run: bloodBlade },
      { name: 'Life Drain', icon: '❤️', cd: 9, dmg: '8', desc: 'Drain health from enemies around you to heal yourself.', run: bloodDrain },
      { name: 'Blood Armour', icon: '🛡️', cd: 18, dmg: '-', desc: 'Harden your blood into armour: half damage for 6 seconds.', run: bloodArmourCast },
    ],
    ult: { name: 'Crimson Rain', icon: '🌧️', dmg: '6 × 8', desc: 'Rain sharp drops of blood over everything around you.', run: bloodUlt },
  },
  {   // Story Mode: you, for the few minutes of the opening before the System switches on and the Blood power wakes.
    name: 'No power yet', unawakened: true, color: 0x3a4250, hair: 0x2b1d14, fx: 0x9aa4ae, jump: 8, cds: [0, 0, 0, 0], unlock: [Infinity, Infinity, Infinity, Infinity], ultLevel: Infinity,
    skills: [1, 2, 3, 4].map(() => ({ name: 'Not awakened', icon: '·', cd: 0, dmg: '-', desc: 'You have no power yet.', run: () => {} })),
    ult: { name: 'Not awakened', icon: '·', dmg: '-', desc: 'You have no power yet.', run: () => {} },
  },
];
const BLOOD_CHAR = 4, NO_POWER_CHAR = 5;
let charIdx = 0;
let unlockedCharIndices = [0, 1]; // the primary/secondary pair chosen at class select; T switches only within this pair

// =====================================================================
// PLAYER
// =====================================================================
// Your own look (Settings > Character): man or woman, skin tone, hair style and colour, build. Kept on this device.
const playerLook = (() => {
  let l = null; try { l = JSON.parse(localStorage.getItem('playerLook') || 'null'); } catch { }
  if (!l || !l.sex || l.tone == null) { l = makeLook(Math.random); l.beard = false; l.height = 1; l.build = 0.97; }
  return l;
})();
function savePlayerLook() { try { localStorage.setItem('playerLook', JSON.stringify(playerLook)); } catch { } }
savePlayerLook();
// You have a real body too, like everyone else (the simple figure is only a stand-in while the bodies load).
// Your clothes follow your class colours; fighting moves turn the body's arms the way the move points them.
const P = makeHumanoid({ outfit: characters[0].color, hair: characters[0].hair, look: playerLook, always: true, followMats: true });
P.hurry = true;   // you move at 5 m/s, a jog: the jog animation keeps your feet under you (a walk at that speed slides along the ground)
const player = P.root;
const playerInjuries = createInjuries(P);   // the marks of the opening's fight on your face (injuries.js)
const swordGrip = new THREE.Group();
swordGrip.position.copy(P.armR.end.position);
swordGrip.rotation.x = 1.0;
P.armR.pivot.add(swordGrip);
mesh(new THREE.BoxGeometry(0.06, 0.04, 1.0), new THREE.MeshStandardMaterial({ color: 0xe6e9ee, metalness: 0.6, roughness: 0.3 }), swordGrip).position.z = 0.55;
mesh(new THREE.BoxGeometry(0.26, 0.06, 0.06), 0xc9a227, swordGrip).position.z = 0.05;
// Held and worn things (sword, gun, backpack) live on the simple figure; while your real body shows, they're
// carried by it instead: in its right hand, pointing the way the move points, and on its back.
const HELD = [];
function holdOnBody(obj, follow) { HELD.push({ obj, home: obj.parent, pos: obj.position.clone(), quat: obj.quaternion.clone(), follow }); }
const _hv = new THREE.Vector3(), _hq = new THREE.Quaternion(), _hm = new THREE.Matrix4(), _hs = new THREE.Vector3(), _hInv = new THREE.Matrix4(), BACK = new THREE.Vector3(0, -0.1, -0.17);
function syncPlayerHeld() {
  const r = P.real;
  for (const H of HELD) {
    if (!r || !r.bones.hand_r || !r.bones.spine_03) { if (H.obj.parent !== H.home) { H.home.add(H.obj); H.obj.position.copy(H.pos); H.obj.quaternion.copy(H.quat); H.obj.scale.setScalar(1); } continue; }
    if (H.obj.parent !== player) player.add(H.obj);
    if (H.follow === 'hand') { r.bones.hand_r.getWorldPosition(_hv); H.home.getWorldQuaternion(_hq); _hq.multiply(H.quat); _hs.setScalar(0.9); }
    else { r.bones.spine_03.getWorldPosition(_hv); player.getWorldQuaternion(_hq); _hv.add(BACK.clone().applyQuaternion(_hq)); _hs.setScalar(0.9); }
    player.updateWorldMatrix(true, false); _hInv.copy(player.matrixWorld).invert();
    _hm.compose(_hv, _hq, _hs).premultiply(_hInv).decompose(H.obj.position, H.obj.quaternion, H.obj.scale);
  }
}
holdOnBody(swordGrip, 'hand');
// Armour worn on the body (the exosuit): each piece follows a bone of your real body, or lies along the segment
// between two bones (an upper arm, a shin), so it moves with you. Without the real body it sits on the simple figure.
const ARMOUR = [];
function wearOnBody(obj, spec) { ARMOUR.push({ obj, ...spec }); player.add(obj); return () => { const i = ARMOUR.findIndex(a => a.obj === obj); if (i >= 0) ARMOUR.splice(i, 1); obj.removeFromParent(); }; }
const _aA = new THREE.Vector3(), _aB = new THREE.Vector3(), _aInv = new THREE.Matrix4(), _aY = new THREE.Vector3(0, 1, 0);
// where a bone of your body is (world space): your real body's bone, or the same point on the simple figure
const SIMPLE_BONE = { pelvis: ['rig', 0, 1.0, 0], spine_03: ['rig', 0, 1.32, 0], neck_01: ['rig', 0, 1.62, 0], Head: ['rig', 0, 1.78, 0],
  clavicle_l: ['armL', 0, 0, 0], clavicle_r: ['armR', 0, 0, 0], upperarm_l: ['armL', 0, -0.02, 0], upperarm_r: ['armR', 0, -0.02, 0], lowerarm_l: ['armL', 0, -0.36, 0], lowerarm_r: ['armR', 0, -0.36, 0], hand_l: ['armL', 0, -0.7, 0], hand_r: ['armR', 0, -0.7, 0],
  thigh_l: ['legL', 0, 0, 0], thigh_r: ['legR', 0, 0, 0], calf_l: ['legL', 0, -0.45, 0], calf_r: ['legR', 0, -0.45, 0], foot_l: ['legL', 0, -0.9, 0], foot_r: ['legR', 0, -0.9, 0] };
function bonePos(r, name, out) {
  const b = r?.bones?.[name]; if (b) { b.getWorldPosition(out); return true; }
  const s = SIMPLE_BONE[name]; if (!s) return false; const node = s[0] === 'rig' ? P.rig : P[s[0]]?.pivot; if (!node) return false;
  out.set(s[1], s[2], s[3]); node.localToWorld(out); return true;
}
function syncArmour() {
  if (!ARMOUR.length) return; const r = P.real;
  player.updateWorldMatrix(true, false); _aInv.copy(player.matrixWorld).invert();
  for (const a of ARMOUR) {
    if (!bonePos(r, a.bone, _aA) || (a.to && !bonePos(r, a.to, _aB))) { a.obj.visible = false; continue; }
    a.obj.visible = true; _aA.applyMatrix4(_aInv);
    if (a.to) { _aB.applyMatrix4(_aInv); const d = _aB.clone().sub(_aA), len = d.length() || 0.01;
      a.obj.position.copy(_aA).addScaledVector(d, 0.5); a.obj.quaternion.setFromUnitVectors(_aY, d.divideScalar(len)); a.obj.scale.set(a.w, len * (a.k ?? 0.95), a.d ?? a.w); }
    else { a.obj.position.copy(_aA); if (a.off) a.obj.position.add(a.off); a.obj.quaternion.identity(); a.obj.scale.set(a.w, a.h, a.d); }
  }
}
swordGrip.visible = false; // nobody starts armed — whether you get a weapon at all depends on your birth roll

// =====================================================================
// INVENTORY: a worn backpack (visible on the back), a contents panel (I to
// open), and a separate "Drop bag" action — dropping is distinct from just
// looking at what's inside.
// =====================================================================
const backpack = new THREE.Group();
backpack.position.set(0, 1.35, -0.26);
mesh(new THREE.BoxGeometry(0.34, 0.42, 0.18), 0x5a4530, backpack);
mesh(new THREE.BoxGeometry(0.28, 0.14, 0.05), 0x4a3824, backpack).position.set(0, 0.1, -0.1);
for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), 0x3a2c1c, backpack).position.set(s * 0.14, 0.05, 0.1);
P.rig.add(backpack); holdOnBody(backpack, 'back');
let hasBag = true, inventory = [
  { name: 'Water bottle', icon: '💧' },
  { name: 'Snack bar', icon: '🍫' },
];
function renderInventory() {
  const box = $('inventoryList'); box.innerHTML = '';
  if (!hasBag) { box.innerHTML = '<div class="sub">You dropped your bag — nothing to carry anything in.</div>'; return; }
  if (!inventory.length) { box.innerHTML = '<div class="sub">Empty.</div>'; return; }
  for (const it of inventory) {
    const row = document.createElement('div'); row.className = 'row';
    row.innerHTML = `<span style="font-size:20px">${it.icon}</span><span style="flex:1">${it.name}</span>`;
    box.appendChild(row);
  }
}
let inventoryOpen = false;
function toggleInventory(open) {
  if (freeMouse) { freeMouse = false; $('mouseHint').style.display = 'none'; $('crosshair').style.display = ''; }
  if (open && boardOpen) { boardOpen = false; $('board').style.display = 'none'; }
  if (open && settingsOpen) { settingsOpen = false; $('settingsPanel').style.display = 'none'; }
  inventoryOpen = open;
  $('inventoryPanel').style.display = open ? 'block' : 'none';
  if (open) { renderInventory(); document.exitPointerLock(); locked = false; }
  else requestGameControl();
}

const SPAWN = new THREE.Vector3(HOME.x, HOME_Y, HOME.minZ - 0.7);   // on the balcony outside your door
player.position.copy(SPAWN);
const DEFAULT_SPAWN=SPAWN.clone();
let houseVisits=null;
const roomChat=createRoomChat({toast:(...a)=>toast(...a),onGame:p=>{if(p?.kind==='versus')sportsGames?.receive(p);else if(p?.kind==='dm'){if(p.to===roomChat.self&&p.text)phone?.receive({id:'p:'+p.from,name:p.fromName||'Player',icon:'🧑',player:true,pid:p.from},String(p.text).slice(0,300));}else houseVisits?.receive(p);},client:supabase,name:()=>playerUsername||'Player',alignment:playerAlignment,playerState:()=>({position:player.position.toArray(),yaw:player.rotation.y,classIndex:charIdx}),onPlayer:data=>onlinePlayers?.receive(data),onPlayerLeft:id=>{onlinePlayers?.remove(id);houseVisits?.playerLeft(id);},onClearPlayers:()=>onlinePlayers?.clear(),pause(){locked=false;mouseHeld=false;document.exitPointerLock();$('start').style.display='none';},resume:()=>requestGameControl()});
const hosting=createHosting({client:supabase,onRoomJoined:room=>roomChat.start(room),onRoomLeft:()=>roomChat.stop(),beforeRoomLeave:()=>onlineAccount?.save(),toast,setSpawn(city){SPAWN.set(city.x,groundY(city.x,city.z),city.z);},resetSpawn(){SPAWN.copy(DEFAULT_SPAWN);}});

let vy = 0, onGround = true;
const pvel = new THREE.Vector3();          // knockback velocity
let playerStun = 0, iFrames = 0, playerBlocking = false, awaken = 0, drownWarned = false, bloodArmour = 0;
let action = null;                          // the move currently being performed
let comboIdx = 0, lastM1 = 0, m1Cd = 0, dashCd = 0, mouseHeld = false;
const stats = { hp: 100, hunger: 80, energy: 80, ult: 0, gold: 0, bladder: 60, bowel: 45, clean: 60 };   // bladder/bowel: how badly you need the toilet; clean: when you last washed
let kills = 0;

// =====================================================================
// PROGRESSION (XP, levels, stat points)
// =====================================================================
const STAT_INFO = {
  str: { name: 'Strength', desc: '+3 M1 damage, +10% skill damage' },
  def: { name: 'Defence', desc: '+15 max health, take 6% less damage' },
  agi: { name: 'Agility', desc: '+6% movement speed' },
  men: { name: 'Mental', desc: 'Psychic power: stronger Psychic Grip (R), grab more targets, faster ultimate charge' },
};
const prog = { level: 1, xp: 0, points: 0, str: 0, def: 0, agi: 0, men: 0 };

// =====================================================================
// ACCOUNT + BIRTH ONBOARDING
// Sign up/log in with Supabase (real auth, hashed passwords server-side —
// nothing sensitive ever sits in localStorage). Each account gets exactly
// one birth roll, ever; the result is stored in the `profiles` table, keyed
// to that account and locked by row-level security so no one can read or
// forge another player's row from the network tab or DevTools.
// =====================================================================
let origin = null;

function rollDieFace(n) {
  const rot = { 1: 'rotateX(0deg) rotateY(0deg)', 6: 'rotateY(180deg)', 2: 'rotateY(-90deg)',
                5: 'rotateY(90deg)', 3: 'rotateX(-90deg)', 4: 'rotateX(90deg)' };
  return rot[n] || rot[1];
}

function showAuthScreen() {
  return new Promise(resolve => {
    $('auth').style.display = 'flex';
    $('start').style.display = 'none';
    let mode = 'signup';
    const title = $('authTitle'), btn = $('authBtn'), switchEl = $('authSwitch'), err = $('authError'), confirmBanner = $('authConfirmBanner'), forgot = $('authForgot');
    function setMode(m) {
      mode = m;
      confirmBanner.style.display = 'none';
      title.textContent = m === 'signup' ? 'Start your story' : 'Welcome back';
      $('authPass').autocomplete = m === 'signup' ? 'new-password' : 'current-password';
      $('authSubtitle').textContent = m === 'signup' ? 'Create your account, discover your beginnings, then step into the world.' : 'Log in to your account and step back into Ashford.';
      btn.textContent = m === 'signup' ? 'Create account' : 'Continue your story';
      switchEl.textContent = m === 'signup' ? 'Already have an account? Log in' : "Don't have an account? Sign up";
      // Signup still needs a real email (for confirmation); login accepts either, since
      // a username already uniquely resolves to one account via email_for_username().
      $('authEmailLabel').textContent = m === 'signup' ? 'Email address' : 'Username or email';
      $('authEmail').type = m === 'signup' ? 'email' : 'text';
      $('authEmail').placeholder = m === 'signup' ? 'you@example.com' : 'Your username or email';
      $('authEmail').autocomplete = m === 'signup' ? 'email' : 'username';
      // Username/gender only matter at signup; forgot-password only matters when logging in.
      for (const id of ['authUsernameLabel', 'authUsername', 'authGenderLabel', 'authGender']) $(id).style.display = m === 'signup' ? '' : 'none';
      forgot.style.display = m === 'login' ? 'block' : 'none';
    }
    setMode('signup');
    switchEl.addEventListener('click', () => setMode(mode === 'signup' ? 'login' : 'signup'));
    // Login accepts a username or an email in the same box. A real email always logs
    // in directly; anything else is looked up via email_for_username() first.
    async function resolveLoginEmail(value) {
      if (value.includes('@')) return { email: value };
      const { data, error } = await supabase.rpc('email_for_username', { p_username: value });
      if (error) return { error: 'Username login needs the usernames SQL section applied in Supabase.' };
      if (!data) return { error: 'No account found with that username.' };
      return { email: data };
    }
    $('authGuest').addEventListener('click', () => {
      let guestId = localStorage.getItem('guestId');
      if (!guestId) { guestId = 'guest-' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('guestId', guestId); }
      $('auth').style.display = 'none';
      resolve({ user: { id: guestId, email: null, isGuest: true } });
    });
    $('authContact').addEventListener('click', () => { $('contactModal').style.display = 'flex'; });
    $('contactClose').onclick = () => { $('contactModal').style.display = 'none'; };   // wired here too since showMenu() (which also sets this) hasn't run yet pre-login
    forgot.addEventListener('click', async () => {
      const typed = $('authEmail').value.trim();
      err.textContent = '';
      if (!typed) { err.textContent = 'Type your username or email above first, then tap "Forgot password?" again.'; return; }
      forgot.disabled = true; const label = forgot.textContent; forgot.textContent = 'Sending…';
      try {
        const resolved = await resolveLoginEmail(typed);
        if (resolved.error) { err.textContent = resolved.error; }
        else {
          const { error } = await supabase.auth.resetPasswordForEmail(resolved.email, { redirectTo: location.origin + '/reset-password.html' });
          err.textContent = error ? error.message : '';
          confirmBanner.textContent = '📧 CHECK YOUR EMAIL FOR A RESET LINK';
          confirmBanner.style.display = error ? 'none' : 'block';
        }
      } catch { err.textContent = 'Could not connect. Check your connection and try again.'; }
      forgot.disabled = false; forgot.textContent = label;
    });
    $('authForm').addEventListener('submit', async e => {
      e.preventDefault();
      if (btn.disabled) return;
      const typed = $('authEmail').value.trim(), password = $('authPass').value;
      const username = $('authUsername').value.trim(), gender = $('authGender').value;
      err.textContent = ''; confirmBanner.style.display = 'none';
      if (!typed || password.length < 6) { err.textContent = mode === 'signup' ? 'Enter an email and a password of at least 6 characters.' : 'Enter your username (or email) and password.'; return; }
      if (mode === 'signup' && !username) { err.textContent = 'Pick a username.'; return; }
      btn.disabled = true; btn.textContent = 'Please wait…';
      let data, error, email = typed;
      try {
        if (mode === 'signup') {
          ({ data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + '/confirm.html', data: { username, gender: gender || null } } }));
          if (error && /usernames_pkey|usernames.*duplicate|duplicate key.*username/i.test(error.message)) error = { message: 'That username is already taken — try another.' };
        } else {
          const resolved = await resolveLoginEmail(typed);
          if (resolved.error) error = { message: resolved.error };
          else ({ data, error } = await supabase.auth.signInWithPassword({ email: resolved.email, password }));
        }
      }
      catch { error = { message: 'Could not connect. Check your connection and try again.' }; }
      btn.disabled = false; btn.textContent = mode === 'signup' ? 'Create account' : 'Continue your story';
      if(mode==='signup'){const duplicate=duplicateEmailMessage(data,error);if(duplicate){setMode('login');$('authEmail').value=email;err.textContent=duplicate;return;}}
      if (error) { err.textContent = verificationEmailMessage(error) || error.message; return; }
      if (mode === 'signup' && !data.session) {
        // Don't make them retype everything: switch straight to the login form, email
        // already filled in, so coming back to this tab after confirming is one click.
        setMode('login');
        $('authEmail').value = email;
        confirmBanner.textContent = '📧 GO TO YOUR EMAIL AND CONFIRM';
        confirmBanner.style.display = 'block';
        return;
      }
      $('auth').style.display = 'none';
      resolve(data.session);
    });
  });
}

async function signOutAndReload() {
  if(onlinePlayReady&&hosting.room)try{await onlineAccount.save();await hosting.prepareReload();}catch(e){toast('Could not save online progress: '+e.message);return;}
  // Guest progress is saved under guestId — clearing it here (as earlier code
  // did) orphaned that save permanently, since a guest has no account to log
  // back into and reclaim it. Leave it alone so "Continue" still finds it.
  try { await supabase.auth.signOut(); } catch {}
  location.reload();
}
async function loadOrCreateProfile(userId) {
  const { data } = await supabase.from('profiles').select('*').eq('user_id', userId).maybeSingle();
  if (data) {
    origin = {
      roll: data.roll, family: data.family, backstory: data.backstory, stats: data.stats, perk: data.perk,
      wealthTier: data.wealth_tier || 'working', housing: data.housing || 'A small rented room',
      startingGold: data.starting_gold ?? 100, maxHealth: data.max_health ?? 100, weapon: data.weapon || null,
    };
    prog.points += data.points || 0;
    stats.gold = data.current_gold ?? origin.startingGold;
    stats.hp = maxHp();
    swordGrip.visible = !!origin.weapon;
    return true; // already born — skip the dice roll
  }
  return false;
}

// =====================================================================
// CLASS SELECT: shown once per new life. Fire and Air are real, built
// characters (Ember/Gale) with full skill kits. Everything else here is
// honestly marked "coming soon" — Water and Rock don't have skill kits
// built yet, and the named specials are locked behind future quests that
// don't exist in the game yet either.
// =====================================================================
const CLASS_DEFS = [
  { key: 'fire', name: 'Fire', icon: '🔥', playable: true, charIndex: 0 },
  { key: 'water', name: 'Water', icon: '💧', playable: true, charIndex: 2 },
  { key: 'air', name: 'Air', icon: '💨', playable: true, charIndex: 1 },
  { key: 'rock', name: 'Rock', icon: '🪨', playable: true, charIndex: 3 },
  { key: 'poison', name: 'Poison', icon: '☠️', locked: true },
  { key: 'lightning', name: 'Lightning', icon: '⚡', locked: true },
  { key: 'thunder', name: 'Thunder', icon: '🌩️', locked: true },
  { key: 'metal', name: 'Metal', icon: '⚙️', locked: true },
  { key: 'blood', name: 'Blood', icon: '🩸', locked: true },
  { key: 'void', name: 'Void', icon: '🕳️', locked: true },
  { key: 'light', name: 'Light', icon: '✨', locked: true },
  { key: 'darkness', name: 'Darkness', icon: '🌑', locked: true },
  { key: 'time', name: 'Time', icon: '⏳', locked: true },
  ...Array.from({ length: 10 }, (_, i) => ({ key: 'soon' + i, name: '???', icon: '❔' })),
];
function showClassSelect(options={}) {
  $('classSelect').querySelector('h1').textContent=options.online?'Choose Your Permanent Class':'Choose Your Elements';
  return new Promise(resolve => {
    $('classSelect').style.display = 'flex';
    const grid = $('classGrid');
    grid.innerHTML = CLASS_DEFS.map((c, i) => `
      <div class="class-card ${c.playable ? 'playable' : 'disabled'}" data-i="${i}">
        ${c.locked ? '<div class="lk">🔒</div>' : `<div class="ico">${c.icon}</div>`}
        <div class="nm">${c.name}</div>
        <div class="st">${c.playable ? 'Ready' : c.locked ? 'Locked' : 'Coming soon'}</div>
      </div>`).join('');
    let primary = null, secondary = null,savingChoice=false;
    const refresh = () => {
      grid.querySelectorAll('.class-card').forEach(card => {
        const def = CLASS_DEFS[Number(card.dataset.i)];
        card.classList.toggle('selected-primary', def === primary);
        card.classList.toggle('selected-secondary', def === secondary);
      });
      $('classSub').textContent = !primary ? 'Pick a primary element, then a secondary — you can switch between the two in-game with T. Most are still being built; only ones marked ready can be picked.'
        : !secondary ? `Primary: ${primary.name}. Now pick a secondary element.` : `Primary: ${primary.name} · Secondary: ${secondary.name}`;
      if(options.online)$('classSub').textContent=primary?'Online class: '+primary.name+'. This choice is permanent for your account.':'Choose one permanent online class. You cannot change it later.';
      $('classConfirm').textContent=options.online?'Choose permanently':'Begin';
      $('classConfirm').disabled = savingChoice||!(primary&&(options.online||secondary));
    };
    grid.querySelectorAll('.class-card').forEach(card => card.addEventListener('click', () => {
      const def = CLASS_DEFS[Number(card.dataset.i)];
      if(savingChoice)return;if(options.online&&def.playable){primary=def;secondary=null;refresh();return;}
      if (!def.playable) { toast(def.locked ? `${def.name} is locked — complete a future quest to unlock it.` : `${def.name} isn't built yet — coming soon.`); return; }
      if (def === primary) { primary = secondary; secondary = null; }
      else if (def === secondary) { secondary = null; }
      else if (!primary) { primary = def; }
      else if (!secondary) { secondary = def; }
      else { primary = def; secondary = null; } // both already picked — start over with this as the new primary
      refresh();
    }));
    refresh();
    $('classConfirm').onclick = async() => {
      if(savingChoice||!primary||!options.online&&!secondary)return;
      if(options.online){savingChoice=true;refresh();try{const account=await options.saveChoice(primary.charIndex);charIdx=account.class_index;unlockedCharIndices=[charIdx];}catch(e){savingChoice=false;refresh();$('classSub').textContent='Class was not saved: '+e.message;return;}}else{unlockedCharIndices=[primary.charIndex,secondary.charIndex];charIdx=primary.charIndex;}
      const c = characters[charIdx];
      P.mats.outfit.color.set(c.color);
      P.mats.hair.color.set(c.hair);
      buildHotbar();
      $('classSelect').style.display = 'none';
      resolve();
    };
  });
}

// Turned off while the OpenAI account has no credits (every roll was silently
// falling back to the same static text, which read as "the AI stopped
// working"). Revisit this properly when building the real game — for now,
// new characters just start with a plain, fixed baseline, no dice, no API call.
const DICE_ENABLED = false;
function runSpawnScreen(userId, persist) {
  if (!DICE_ENABLED) {
    origin = {
      roll: null, family: null, backstory: null,
      stats: { confidence: 50, peace: 50, karma: 50, wisdom: 50 },
      perk: null, wealthTier: 'working', housing: 'A small rented room',
      startingGold: 150, maxHealth: 100, weapon: null,
    };
    stats.gold = origin.startingGold;
    stats.hp = maxHp();
    swordGrip.visible = false;
    return showClassSelect();
  }
  return new Promise(resolve => {
    $('spawn').style.display = 'flex';
    $('start').style.display = 'none';
    const dieEl = $('die'), btn = $('spawnBtn');
    btn.addEventListener('click', async () => {
      btn.disabled = true; btn.textContent = 'Rolling…';
      let spinTimer = setInterval(() => { dieEl.style.transform = rollDieFace(1 + Math.floor(Math.random() * 6)); }, 120);
      const roll = 1 + Math.floor(Math.random() * 6);
      const [res] = await Promise.all([
        (navigator.onLine?fetch('/api/generate-life', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ roll }) }):Promise.resolve(null))
          .then(r => r?.json()).catch(() => null),
        new Promise(r => setTimeout(r, 1400)),
      ]);
      clearInterval(spinTimer);
      dieEl.style.transform = rollDieFace(roll);
      const data = res && !res.error ? res : null;
      origin = {
        roll,
        family: data?.family || 'An unremembered family',
        backstory: data?.backstory || 'The details of your birth are lost, but you are here now, and that is what matters.',
        stats: data?.stats || { confidence: 50, peace: 50, karma: 50, wisdom: 50 },
        perk: data?.perk || 'A clean slate',
        wealthTier: data?.wealthTier || 'working',
        housing: data?.housing || 'A small rented room',
        startingGold: Number.isFinite(data?.startingGold) ? data.startingGold : 100,
        maxHealth: Number.isFinite(data?.maxHealth) ? data.maxHealth : 100,
        weapon: data?.startingWeapon && data.startingWeapon !== 'none' ? data.startingWeapon : null,
      };
      prog.points += roll;
      stats.gold = origin.startingGold;
      stats.hp = maxHp();
      swordGrip.visible = !!origin.weapon;
      // Solo play re-rolls a fresh life every time — nothing to save. The one-time,
      // permanent roll (saved to `profiles`) is reserved for hosting/joining a
      // persistent shared world, once that exists.
      if (persist) {
        const { error } = await supabase.from('profiles').insert({
          user_id: userId, roll, family: origin.family, backstory: origin.backstory, stats: origin.stats, perk: origin.perk,
          wealth_tier: origin.wealthTier, housing: origin.housing, starting_gold: origin.startingGold, max_health: origin.maxHealth, weapon: origin.weapon,
          points: roll,
        });
        if (error) console.error('Failed to save profile:', error.message);
      }
      $('spawnRoll').textContent = `You rolled a ${roll}`;
      $('spawnFam').textContent = origin.family;
      $('spawnBio').textContent = origin.backstory;
      $('spawnPerk').textContent = `Perk: ${origin.perk} · ${origin.housing} · Starting gold: ${origin.startingGold} · ${origin.weapon ? 'Weapon: ' + origin.weapon : 'Unarmed'}`;
      $('spawnResult').style.display = 'block';
    });
    $('beginBtn').addEventListener('click', () => { $('spawn').style.display = 'none'; showClassSelect().then(resolve); });
  });
}

// =====================================================================
// SOLO SAVE: localStorage, keyed per account, so "Offline mode" remembers
// your life (origin, level, gold, position) across reloads instead of
// re-rolling every time. "New game" explicitly wipes it and rolls fresh.
// =====================================================================
let soloMode = false, soloUserId = null, soloSaveTimer = 0;
const soloSaveKey = userId => 'aw_solo_save_' + userId;
function loadSolo(userId) { try { const raw = localStorage.getItem(soloSaveKey(userId)); return raw ? JSON.parse(raw) : null; } catch { return null; } }
function clearSolo(userId) { try { localStorage.removeItem(soloSaveKey(userId)); } catch {} }
// Story Mode death, after the 24-hour wait: you come back as a new player. Everything about the old you is
// wiped (save, System, phone, skills, bank phone, purchases), every resident forgets you, and the game reloads
// straight into the opening film. The server has already opened the new life (story_run_reborn).
function startOverAsNewPlayer(life){
  const uid=soloUserId;soloMode=false;   // stop the old life being saved again on the way out
  clearSolo(uid);
  for(const k of ['system:'+uid,'cryptic:'+uid,'alignment:'+uid,'support:'+uid,'specialUnlocked','villainKills','specialTrainingKills','aw.phone.v1','aw.info.v1','anotherworld-arcade-tickets','anotherworld-fair-tickets'])try{localStorage.removeItem(k);}catch{}
  try{society?.forgetPlayer();}catch{}
  try{sessionStorage.setItem('storyStartOver',JSON.stringify({uid,life}));}catch{}
  shutDownForReload();location.reload();
}
function saveSolo() {
  if (!soloMode || !soloUserId) return true;
  try {
    localStorage.setItem(soloSaveKey(soloUserId), JSON.stringify({
      origin, prog, gold: stats.gold, charIdx, unlockedCharIndices,
      kitchen:kitchen?.snapshot(),rent:rent?.snapshot(),careers:careers?.snapshot(),roadWear:roadWear?.snapshot(),adventure:adventureServices?.snapshot(),buildingCondition:conditions?.snapshot(),property:property?.snapshot(),licences:licences.snapshot(),cityServices:cityServices?.snapshot(),support: supportSkills?.snapshot(),supportCounters,heroDungeonKills,reputation:reputation.snapshot(),stats:{...stats},inventory,hasBag,dayTime,reconstructionDays,pitch,cameraView,monsterQuestKills,
      metro:metro?.snapshot(),sewer:sewers?.snapshot(),law:roadLaw?.snapshot(),hunter:hunterGuilds?.snapshot(),transport:transport?.snapshot(),sitting:sitting&&activeSitSpot?{x:activeSitSpot.x,z:activeSitSpot.z}:null,
      navy:navy?.snapshot(),intercityRail:intercityRail?.snapshot(),questState:cityLife?.quests.map(q=>({name:q.name,active:q.active,claimed:q.claimed,target:q.target})),space:spaceCentre?.snapshot(),
      driving:inCar&&driving?{kind:driving.kind,name:driving.name,ownedId:driving.ownedId,machineId:driving.machineId,heli:!!driving.heli&&!driving.spaceship&&!driving.ownedId,color:driving.heli?driving.color:undefined,index:vehicles.indexOf(driving),position:driving.group.position.toArray(),rotation:driving.group.rotation.toArray(),health:driving.health,speed:driving.speed,alt:driving.alt}:null,
      dungeon:dungeon?{gate:{name:dungeon.gate.name,level:dungeon.gate.level,rank:dungeon.gate.rank,stars:dungeon.gate.stars,theme:dungeon.gate.theme,tier:dungeon.gate.tier,finalBoss:dungeon.gate.finalBoss,persistent:dungeon.gate.persistent},wave:dungeon.wave,waves:dungeon.waves,cleared:dungeon.cleared,nextT:dungeon.nextT,entryLevel:dungeon.entryLevel,secretBonus:dungeon.secretBonus,returnPos:dungeon.returnPos.toArray(),mobs:dungeon.mobs.map(m=>({type:m.type,level:m.level,hp:m.hp,alive:m.alive,position:m.root.position.toArray(),boss:m===dungeon.boss}))}:null,
      pos: { x: player.position.x, y: player.position.y, z: player.position.z }, yaw,
      indoors: inCivicInterior && civicReturnPos ? { name: currentVenueName, back: civicReturnPos.toArray() } : null,   // (which building, and the street outside it)
    }));
    return true;
  } catch {return false;}
}
function applySoloSave(save) {
  origin = save.origin;
  Object.assign(prog, save.prog);
  stats.gold = save.gold ?? 0;
  stats.hp = maxHp();
  swordGrip.visible = !!origin.weapon;
  if (Array.isArray(save.unlockedCharIndices) && save.unlockedCharIndices.length >= 1) unlockedCharIndices = save.unlockedCharIndices;
  if (Number.isInteger(save.charIdx) && characters[save.charIdx]) {
    charIdx = save.charIdx;
    const c = characters[charIdx];
    P.mats.outfit.color.set(c.color);
    P.mats.hair.color.set(c.hair);
    buildHotbar();
  }
  if (save.pos) player.position.set(save.pos.x, save.pos.y, save.pos.z);
  if (!save.dungeon) resumeIndoors(save.indoors);
  if (typeof save.yaw === 'number') yaw = save.yaw;
  if(save.stats)Object.assign(stats,save.stats);if(Array.isArray(save.inventory))inventory=save.inventory;if(typeof save.hasBag==='boolean'){hasBag=save.hasBag;backpack.visible=hasBag;}
  if(Number.isFinite(save.dayTime))dayTime=save.dayTime;if(Number.isFinite(save.reconstructionDays))reconstructionDays=save.reconstructionDays;if(Number.isFinite(save.pitch))pitch=save.pitch;
  supportSkills?.restore(save.support);if(save.supportCounters)supportCounters=save.supportCounters;specialUnlocked=!!supportSkills?.equipped;buildHotbar();
  heroDungeonKills=save.heroDungeonKills||0;reputation.restore(save.reputation);isVillain=reputation.score<0;
  monsterQuestKills=save.monsterQuestKills||0;for(const q of cityLife?.quests||[]){const saved=save.questState?.find(s=>s.name===q.name);if(saved)Object.assign(q,saved);}
  kitchen?.restore(save.kitchen);rent?.restore(save.rent);careers?.restore(save.careers);roadWear?.restore(save.roadWear);conditions?.restore(save.buildingCondition);property?.restore(save.property);licences.restore(save.licences);navy?.restore(save.navy);intercityRail?.restore(save.intercityRail);spaceCentre?.restore(save.space);metro?.restore(save.metro);sewers?.restore(save.sewer);transport?.restore(save.transport);
  if(save.sitting){const seat=sitSpots.find(s=>s.x===save.sitting.x&&s.z===save.sitting.z&&!s.broken);if(seat)toggleSit(seat);}
  adventureServices?.restore(save.adventure);
  roadLaw?.restore(save.law);hunterGuilds?.restore(save.hunter);
  cityServices?.restore(save.cityServices);
  if(save.driving){const sd=save.driving,mach=sd.machineId&&workMachines.find(m=>m.machineId===sd.machineId);if(mach)takeWorkMachine(mach);
    // a stolen helicopter isn't part of the world until you take it: bring it back
    const stolenHeli=!mach&&sd.heli?Object.assign(makeHelicopter({name:sd.name,color:sd.color??0x2f6f8f}),{stolen:true,reputationTheft:true}):null;
    const v=mach||stolenHeli||(save.driving.ownedId?vehicles.find(v=>v.ownedId===save.driving.ownedId):vehicles[save.driving.index]?.kind===save.driving.kind?vehicles[save.driving.index]:null);if(v&&!v.disabled){v.group.position.fromArray(save.driving.position);v.group.rotation.fromArray(save.driving.rotation);v.health=save.driving.health??v.health;v.speed=save.driving.speed||0;if(save.driving.alt!=null)v.alt=save.driving.alt;driving=v;inCar=true;v.ai=null;activeDrivingControls={carMovement:controlPrefs.carMovement,drivingMode:controlPrefs.drivingMode};}}
  if(save.dungeon){const d=save.dungeon;dungeon={...d,returnPos:new THREE.Vector3().fromArray(d.returnPos),mobs:[],boss:null};applyTheme(d.gate.theme);for(const saved of d.mobs){if(!MONSTERS[saved.type])continue;const m=makeMonster(saved.type,saved.level,new THREE.Vector3().fromArray(saved.position));m.hp=saved.hp;m.alive=saved.alive;m.root.visible=saved.alive;m.respawn=saved.alive?0:Infinity;dungeon.mobs.push(m);if(saved.boss)dungeon.boss=m;}setGateColor(exitGate,d.cleared?0xffd166:0xffffff);}

}

// Story Mode: no element pick. You are the story's protagonist: poor, broke in a rented room, and powerless until the
// System switches on in the opening. That is when the Blood power wakes in you.
function storyProtagonist() {
  origin = { roll: null, family: null, backstory: null, stats: { confidence: 50, peace: 50, karma: 50, wisdom: 50 },
    perk: null, wealthTier: 'poor', housing: 'A cold rented room in the poorest district', startingGold: 12, maxHealth: 100, weapon: null };
  stats.gold = origin.startingGold; stats.hp = maxHp(); swordGrip.visible = false;
  charIdx = NO_POWER_CHAR; unlockedCharIndices = [NO_POWER_CHAR];
  P.mats.outfit.color.set(characters[charIdx].color); P.mats.hair.color.set(characters[charIdx].hair);
  buildHotbar();
}

// The System switched on (system.js calls this whenever it does, or when a game with it already on is continued, so
// players from before this rule get it too). Only someone with no power yet is changed: an older save keeps its element.
function awakenBlood() {
  if (charIdx !== NO_POWER_CHAR) return;
  charIdx = BLOOD_CHAR; unlockedCharIndices = [BLOOD_CHAR];
  buildHotbar(); saveSolo();
  toast('◆ [SYSTEM] Power acquired: Blood. Your first skill is Blood Whip.');
}

function showMenu(hasSave) {
  return new Promise(resolve => {
    $('menu').style.display = 'block';
    if (hasSave) {
      $('menuOfflineLabel').textContent = 'Continue';
      $('menuOfflineSub').textContent = 'Pick up where you left off';
    }
    $('menuOffline').onclick = () => {
      // phones only allow speech that starts from a tap: unlock it now so the opening film can narrate
      if (!hasSave) try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch {}
      $('menu').style.display = 'none'; resolve(hasSave ? 'continue' : 'new'); };
    if (hasSave && isAdmin && !$('menuReplay')) {   // admin only: wipe this account's story and play it again from the start
      const b = document.createElement('button'); b.id = 'menuReplay';
      b.innerHTML = '<b>🛠 Replay story (admin)</b><span class="sub">Erase this account\'s story and start again</span>';
      $('menuOffline').closest('div').after(b);
      let armed = false;
      b.onclick = async () => {
        if (!armed) { armed = true; b.querySelector('.sub').textContent = 'Tap again to erase your story progress and replay'; return; }
        b.disabled = true;
        try { const r = await supabase.rpc('story_run_reset'); if (r.error) throw r.error; } catch (e) { toast('Replay failed: ' + (e.message || e)); b.disabled = false; return; }
        const uid = registryUserId; clearSolo(uid); try { localStorage.removeItem('system:' + uid); } catch {}
        $('menu').style.display = 'none'; resolve('new');
      };
    }
    $('offlineInfoBtn').onclick = (e) => { e.stopPropagation(); const box = $('offlineInfoBox'); box.style.display = box.style.display === 'none' ? 'block' : 'none'; };
    // There is no "New story": a Story Mode run is started once and can only be continued, so nobody can
    // restart to dodge a death or redo choices.
    // World Mode: no servers to host or join; everyone signed in shares one world
    $('menuWorld').onclick = async () => { const b = $('menuWorld'); if (b.disabled) return; b.disabled = true; try { await hosting.enterWorld(); $('menu').style.display = 'none'; resolve('world'); } catch (e) { toast(e.message); } finally { b.disabled = false; } };
    // Create Mode: build your own world on empty land (create.html)
    $('menuCreate').onclick = () => { location.href = './create.html'; };
    $('menuContact').onclick = () => { $('contactModal').style.display = 'flex'; };
    $('contactClose').onclick = () => { $('contactModal').style.display = 'none'; };
    $('menuSignout').onclick = () => signOutAndReload();
  });
}

let isAdmin = false, phone = null;
// Admin god mode: infinite health, energy and money, never hungry, level 1000, maxed stats. On by default for admins;
// they can switch it off in the System window (to test deaths, say).
let adminFlying = false, lastSpaceTap = 0;
// admin flight: double-tap Space to take off or land (only with god mode on)
document.addEventListener('keydown', e => { if (e.code !== 'Space' || e.repeat || !isAdmin || !adminGod || !soloMode) return; const t = performance.now(); if (t - lastSpaceTap < 320) { adminFlying = !adminFlying; vy = 0; toast(adminFlying ? '🕊️ Flying. Space up, Z down, Shift to go fast. Double-tap Space to land.' : '🕊️ Landing.'); lastSpaceTap = 0; } else lastSpaceTap = t; }, true);
let adminCityHome = null;
let adminGod = (()=>{try{return localStorage.getItem('adminGod')!=='0';}catch{return true;}})(), adminMaxed = false;
// Homes that fit who you are (home-styles.js): everyone else starts poor in a run-down home with no car;
// the admin has a house in the city (where they start) and a mansion with a pool, supercars and a private airstrip
// on new land east of The Reserve.
function setUpHome(){
  if(isAdmin){
    if(adminEstate||!homeKitCtx)return;
    adminEstate=buildAdminEstate({scene,K:makeKit(homeKitCtx),sitSpots,camBlockers,makeTex,toast,curb:CURB,title:'XENOS ESTATE',sleep:()=>sleep(),chore:(k,o)=>doChore(k,o),planeBlocks,basement:spec=>basements?.add(spec),doors:roomDoors,workout:()=>{stats.energy=clamp(stats.energy-10,0,100);stats.clean=Math.max(0,(stats.clean??60)-20);gainXp(2);},
      makeVehicle:(k,c,st)=>makeVehicle(k,c,st),makeAircraft:a=>makeAircraft(a)});
    { const b=adminEstate.bounds; woodland?.clearRect(b.minX-4,b.maxX+4,b.minZ-4,b.maxZ+4); }   // (the estate is built after sign-in, when the forest is already planted: none of it inside the wall)
    poolZones.push(...adminEstate.pools);
    if(adminEstate.tv)movieTv?.register(adminEstate.tv.screen,adminEstate.tv.at,()=>Math.abs(player.position.y-adminEstate.tv.at.y)<2);   // the lounge TV upstairs
    townPlaces?.destinations?.push({name:'Your mansion (Xenos Estate)',x:adminEstate.home.x,z:adminEstate.home.z});
    // ...and a house in the city where the admin starts out (the mansion is still theirs): one of the town's existing
    // houses, the one nearest the middle of Ashford, so nothing new is built on top of anything
    const cityHome=houses.slice(1).reduce((b,h)=>{const d=Math.hypot((h.minX+h.maxX)/2-20,h.maxZ-0);return !b||d<b.d?{h,d}:b;},null)?.h;
    if(cityHome){ const hx=(cityHome.minX+cityHome.maxX)/2, hz=cityHome.maxZ; adminCityHome={x:hx,z:hz+1};
      SPAWN.set(hx,CURB,hz+1);   // on the garden path, just outside the front door
      townPlaces?.destinations?.push({name:'Your city house (Ashford)',x:hx,z:hz+1}); }
  }else{
    const bed=homeRooms.rooms.find(q=>q.name==='bedroom');
    makeRundown({scene,makeTex,curb:CURB,floorY:HOME_Y,home:HOME,bedroom:bed?{x:(bed.minX+bed.maxX)/2,z:(bed.minZ+bed.maxZ)/2}:null});
  }
  if(solidProps.count)rebuildSolidProps();
  scene.remove(myCar.group);const i=vehicles.indexOf(myCar);if(i>=0)vehicles.splice(i,1);myCar.disabled=true;   // nobody starts with that car: you're broke (the admin has the estate's cars)
}
function updateAdminGod(){
  if(!isAdmin||!adminGod)return;
  if(!adminMaxed){adminMaxed=true;prog.level=Math.max(prog.level,1000);prog.xp=0;prog.str=Math.max(prog.str,100);prog.def=Math.max(prog.def,100);prog.men=Math.max(prog.men,100);prog.agi=Math.max(prog.agi,25);buildHotbar();toast('🛠 Admin: god mode on (infinite health, energy and money, never hungry, level 1000, maxed stats).');}
  stats.hp=maxHp();stats.energy=100;stats.hunger=100;
  if(stats.gold<1e9)stats.gold=1e9;   // the admin never runs out of money
}
let playerUsername = null;   // set once the user signs in/up; null for guests or if they skipped it
function offlinePlayerSession(){let id=localStorage.getItem('lastSoloPlayer')||localStorage.getItem('guestId');if(!id){id='guest-'+crypto.randomUUID();localStorage.setItem('guestId',id);}return {user:{id,isGuest:true}};}
async function boot() {
  let session=null;
  if(navigator.onLine){try{const result=await Promise.race([supabase.auth.getSession(),new Promise(resolve=>setTimeout(()=>resolve(null),8000))]);session=result?.data?.session||null;}catch{}}
  window.gameLoading?.hide();
  const activeSession = navigator.onLine?(session||await showAuthScreen()):offlinePlayerSession();
  // Keep the city covered while preparing the account/home. Without this,
  // dismissing sign-in can trigger a costly full-world render before the menu.
  window.gameLoading?.show(95,'Preparing your menu...');
  registryUserId=activeSession.user.isGuest?null:activeSession.user.id;   // the world registry only takes signed-in players' reports
  alignmentUserId=activeSession.user.id;reputation.restore(0);try{const role=JSON.parse(localStorage.getItem('alignment:'+alignmentUserId));if(role){heroDungeonKills=role.heroDungeonKills||0;villainKills=role.villainKills||0;reputation.restore(role.reputation);isVillain=reputation.score<0;}}catch{}
  playerUsername = activeSession.user.isGuest?(localStorage.getItem('lastPlayerName')||'Guest'):await requireUsername(supabase);
  if(!activeSession.user.isGuest)localStorage.setItem('lastPlayerName',playerUsername);
  try{const support=JSON.parse(localStorage.getItem('support:'+activeSession.user.id));if(support){supportSkills?.restore(support.skill);supportCounters=support.counters||supportCounters;monsterQuestKills=support.kills||monsterQuestKills;specialUnlocked=!!supportSkills?.equipped;buildHotbar();}}catch{}
  if (!activeSession.user.isGuest) supabase.from('logins').insert({ user_id: activeSession.user.id });
  const existingSave = loadSolo(activeSession.user.id);
  const restoringUpdate=sessionStorage.getItem('resumeAfterUpdate')===activeSession.user.id&&!!existingSave;sessionStorage.removeItem('resumeAfterUpdate');
  // the server's record of this account's Story Mode run (it outlives a cleared browser)
  let storyRun=null;
  if(navigator.onLine&&!activeSession.user.isGuest){try{const r=await Promise.race([supabase.rpc('story_run_status'),new Promise(res=>setTimeout(()=>res(null),6000))]);storyRun=r?.data||null;}catch{}}
  // admin accounts (listed privately on the server) can replay the story and use the System's admin tools
  if(navigator.onLine&&!activeSession.user.isGuest){try{const r=await supabase.rpc('is_admin');isAdmin=r?.data===true;}catch{}}
  await new Promise(r=>setTimeout(r,0));   // offline there's nothing to wait for, so let the rest of the world (your car included) finish being made first
  setUpHome();
  // coming back from a death as a new player: no menu, straight into the opening
  let startOver=null;try{startOver=JSON.parse(sessionStorage.getItem('storyStartOver')||'null');sessionStorage.removeItem('storyStartOver');}catch{}
  if(startOver&&startOver.uid!==activeSession.user.id)startOver=null;
  window.gameLoading?.hide();
  const mode = startOver?'new':restoringUpdate?'continue':await showMenu(!!existingSave||!!storyRun);
  window.gameLoading?.show(10,'Preparing your adventure...');
  if (mode === 'continue' && !existingSave) {
    storyProtagonist();   // the run exists on the server but this device has no save: carry on from the room, no reset
  } else if (mode === 'continue') {
    applySoloSave(existingSave);
    wanted = 0; pursuitBackupCooldown = 0;   // a reload should never resume with police already after you
  } else if (mode === 'new') {
    clearSolo(activeSession.user.id);reputation.restore(0);isVillain=false;saveAlignment();
    window.gameLoading?.hide();
    storyProtagonist();
    window.gameLoading?.show(35,'Creating your character data...');
  }
  if(mode==='host'||mode==='join'||mode==='world'){
    let account=await onlineAccount.load();
    origin={roll:null,family:null,backstory:null,stats:{confidence:50,peace:50,karma:50,wisdom:50},perk:null,wealthTier:'working',housing:'Online resident',startingGold:150,maxHealth:100,weapon:null};
    stats.gold=150;stats.hp=maxHp();
    if(!account){window.gameLoading?.hide();await showClassSelect({online:true,saveChoice:index=>onlineAccount.claim(index)});account=onlineAccount.account;}
    charIdx=account.class_index;unlockedCharIndices=[charIdx];const c=characters[charIdx];P.mats.outfit.color.set(c.color);P.mats.hair.color.set(c.hair);swordGrip.visible=false;
    const onlineSave=account.progress||{};
    if(onlineSave.prog)Object.assign(prog,onlineSave.prog);if(onlineSave.stats)Object.assign(stats,onlineSave.stats);
    inventory=Array.isArray(onlineSave.inventory)?onlineSave.inventory:inventory;hasBag=onlineSave.hasBag??true;backpack.visible=hasBag;
    supportSkills.restore(onlineSave.support);supportCounters=onlineSave.supportCounters||{dungeons:0,bosses:0};monsterQuestKills=onlineSave.monsterQuestKills||0;
    heroDungeonKills=onlineSave.heroDungeonKills||0;villainKills=onlineSave.villainKills||0;reputation.restore(onlineSave.reputation);isVillain=reputation.score<0;specialUnlocked=!!supportSkills.equipped;
    adventureServices.restore(onlineSave.adventure);cityServices.restore({owned:onlineSave.ownedCars||[]});for(const q of cityLife.quests){const state=onlineSave.quests?.find(s=>s.name===q.name);if(state)Object.assign(q,state);}
    saveAlignment();persistSupportProgress();buildHotbar();player.position.copy(SPAWN);
  }
  if (mode === 'continue' || mode === 'new') { soloMode = true; soloUserId = activeSession.user.id;localStorage.setItem('lastSoloPlayer',soloUserId); }
  window.addEventListener('beforeunload', saveSolo);
  window.addEventListener('pagehide',saveSolo);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveSolo();});
  onlinePlayReady=mode==='host'||mode==='join'||mode==='world';
  window.gameLoading?.show(60,'Preparing buildings, vehicles and textures...');
  await visualAssetsReady;
  fixMirroredSigns(); setTimeout(()=>fixMirroredSigns(),20000);   // signs read the right way round from both sides
  setTimeout(()=>rebuildSolidProps(),20000);   // once the world has finished building
  setTimeout(()=>adminEdit?.load(isAdmin&&soloMode?soloUserId:null,{admin:isAdmin}),0);   // the admin's changes to the world (admin-edit.js): the same for every player, in every mode
  // ?audit: list every place in the world where two things overlap (world-grid.js). Changes nothing.
  if(new URLSearchParams(location.search).has('audit'))setTimeout(()=>{
    const skip=new Set([player,...vehicles.map(v=>v.group),...(transport?.services||[]).map(s=>s.g),transport?.airport?.g].filter(Boolean));
    const dests=townPlaces?.destinations||[];
    const areaName=(x,z)=>{let best=null,bd=1e9;for(const d of dests){const q=Math.hypot(d.x-x,d.z-z);if(q<bd){bd=q;best=d.name;}}return bd<400?best:`open land near (${Math.round(x/50)*50}, ${Math.round(z/50)*50})`;};
    const roads=roadRectList.map(r=>({minX:r.minX+.5,maxX:r.maxX-.5,minZ:r.minZ+.5,maxZ:r.maxZ-.5}));
    const t0=performance.now(),result=auditScene(THREE,scene,{skip,areaName,roads,colliders});
    window.__worldAudit=result;console.log('[world-grid] audit:',result.clashes.length,'clashes among',result.boxes,'things in',Math.round(performance.now()-t0),'ms',result.summary);
  },20000);
  window.gameLoading?.show(85,'Saving your progress...');
  if(soloMode&&!saveSolo())throw new Error('Unable to save progress on this device.');
  perfBudget.start();
  renderer.render(scene,camera);
  await window.gameLoading?.complete();
  $('start').style.display = 'flex';
  if(mobileControls?.mobile)requestGameControl();
  else {locked=true;freeMouse=true;$('start').style.display='none';$('mouseHint').textContent='Click the game to control the camera';$('mouseHint').style.display='block';renderer.domElement.addEventListener('click',()=>{setFreeMouse(false);requestGameControl();},{once:true});}
  // Story Mode: a new story plays the opening; a continued one restores the System (and any death wait)
  if(soloMode&&system){if(mode==='new')system.begin(startOver?.life||storyRun?.life||1);else system.resume(storyRun);}
}
addEventListener('game-before-update',event=>{event.detail.waitUntil((async()=>{if(soloMode){if(!saveSolo())throw new Error('Solo progress could not be written to device storage');sessionStorage.setItem('resumeAfterUpdate',soloUserId);shutDownForReload();}else if(hosting.room){await onlineAccount?.save();await hosting.prepareReload();shutDownForReload();}})());});
// Start boot only after all world construction has finished (at the module end).
// Construction yields below; starting here would expose uninitialized systems.
const maxHp = () => (origin?.maxHealth ?? 100) + prog.def * 15;
const xpToNext = () => 50 + prog.level * 50;
// A roll of 1 drains hunger/energy 50% faster for this profile, forever; a roll of 6 drains 30% slower.
// This is the one lasting mechanical consequence of the birth roll — everything else from it is flavor text.
// Real consequence for starting homeless (destitute wealth tier, or housing text that
// says so): hunger/energy drain another 40% faster on top of the roll penalty — sleeping
// rough is harder than even a poor but housed start.
const isHomeless = () => origin && (origin.wealthTier === 'destitute' || /no fixed home|homeless|sleeps rough|shelter/i.test(origin.housing || ''));
const drainMul = () => (origin ? 1.6 - origin.roll * 0.1 : 1) * (isHomeless() ? 1.4 : 1);
const defMul = () => 1 / (1 + prog.def * 0.06) * gearMul('def');
// Stat changes from gear and stims (black market, mech suits): each source has dmg/def/speed.
const statSources = [];
const gearMul = k => statSources.reduce((m, s) => m * (s?.[k] ?? 1), 1);
const psyDmg = () => 10 + prog.men * 4;
const psyCdMax = () => Math.max(4, 9 - prog.men * 0.3);
const speedMul = () => (1 + prog.agi * 0.06) * CHEAT_SPEED_MULT*(supportSkills?.speedMultiplier||1) * gearMul('speed');
// A weak start (low birth-roll confidence) hits for less; a strong one hits harder.
// confidence 0 -> 0.5x, confidence 55 (no origin yet) -> ~1x, confidence 100 -> 1.5x.
// Fighting bare-handed (no starting weapon) hits for 35% less than fighting armed.
const attackDmg = () => (6 + prog.str * 3) * (0.5 + (origin?.stats.confidence ?? 55) / 100) * (origin && !origin.weapon ? 0.65 : 1);
const S = n => n * (1 + prog.str * 0.1);            // scales skill damage by Strength
const dmgMul = () => (awaken > 0 ? 1.3 : 1) * gearMul('dmg');

function gainXp(n) {
  prog.xp += n;
  while (prog.xp >= xpToNext()) {
    prog.xp -= xpToNext();
    prog.level++; systemOrb?.feel('delighted', 5);
    prog.points += 3;
    stats.hp = maxHp();
    toast(`Level up! You are level ${prog.level}. Press C to spend points.`);
  }
  if (boardOpen) renderBoard();
}
function spendPoint(key) {
  if (prog.points <= 0) return;
  prog.points--;
  prog[key]++;
  if (key === 'def') stats.hp += 15;
  renderBoard();
}

// =====================================================================
// VEHICLES (your car, traffic, police, buses) + PLANES
// =====================================================================
const vehicles = [];
// WORK MACHINES: the excavators, dump trucks, mixer lorries, rollers, pavers, crew vans and port forklifts are scenery
// that the building sites, road crews and the port move about themselves. Each one is registered here so you can also
// steal it and drive it (slowly; they're heavy). Until it's stolen it is NOT in vehicles: it can sit inside a moved or
// hidden site group, so nothing else should treat it as traffic. Once stolen it joins the world like any other vehicle,
// and its module sees machine.stolen and leaves it alone (a road crew sends for a replacement).
const workMachines = [];
const inScene = o => { for (let p = o; p; p = p.parent) { if (!p.visible) return false; if (p === scene) return true; } return false; };
function registerWorkMachine(g, { id, name, maxSpeed = 5, radius = 1.8, length = 4, stats = {}, onSteal } = {}) {
  if (!g) return null;
  for (let i = workMachines.length - 1; i >= 0; i--) { const o = workMachines[i]; if (!o.stolen && (o.machineId === id || !o.group.parent)) workMachines.splice(i, 1); }   // replaced or torn down
  const v = { kind: 'machine', machineId: id, name, group: g, wheels: [], speed: 0, radius, length, maxSpeed, ai: { parked: true }, passengers: null,
    stealable: true, workMachine: true, health: 100, stats: { accel: 0.35, brake: 0.7, handling: 0.7, ...stats }, onSteal };
  workMachines.push(v); return v;
}
function takeWorkMachine(v) {   // it leaves its site and becomes an ordinary (stolen) vehicle
  if (v.stolen) return;
  if (v.group.parent !== scene) { v.group.parent?.updateWorldMatrix(true, false); scene.attach(v.group); }
  v.group.rotation.set(0, v.group.rotation.y, 0); v.group.visible = true;
  v.stolen = true; v.ai = null; if (!vehicles.includes(v)) vehicles.push(v);
  v.onSteal?.(v);
}
let drivingSchool = null, ridge = null, blackMarket = null, military = null, navyCrew = null, conditions = null, football = null, race = null, doors = null, hills = null, homeBuilder = null, estate = null, roadLinks = null, roadCrew = null, property = null;
let adminEdit = null, adminTools = null, presidentialResidence = null, guardedSites = null, motorcade = null, driving = null, inCar = false, wanted = 0, pursuitBackupCooldown = 0, militaryAlert = 0;
let lastPlayerGunshot = -Infinity;
let riding = null;   // a parkPets horse object currently being ridden
const policeLastSeen = new THREE.Vector3();
const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2cc, emissiveIntensity: 0.3 });
const tailMat = new THREE.MeshStandardMaterial({ color: 0x880000, emissive: 0xff2020, emissiveIntensity: 0.3 });
let lastNightGlow = 0;   // 0 by day, up to 1 at night (set by the lighting update)
const glassMat = new THREE.MeshStandardMaterial({ color: 0x1c2833, roughness: 0.1, metalness: 0.5 });
const tyreMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });
const hubMat = new THREE.MeshStandardMaterial({ color: 0xb0b4b8, metalness: 0.5, roughness: 0.4 });
const tyreGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
const hubGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.32, 10);
const sirenRed = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff0000, emissiveIntensity: 0 });
const sirenBlue = new THREE.MeshStandardMaterial({ color: 0x000055, emissive: 0x2060ff, emissiveIntensity: 0 });
const ambRed = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff0000, emissiveIntensity: 0 });
const ambWhite = new THREE.MeshStandardMaterial({ color: 0x333333, emissive: 0xffffff, emissiveIntensity: 0 });
const ambCrossMat = new THREE.MeshStandardMaterial({ color: 0xe84118, roughness: 0.5 });

function makeVehicle(kind, color, style) {
  if(['car','police','ambulance','motorcycle','bicycle'].includes(kind)){
   const v=buildRoadVehicle({scene,makeTex,kind,color,headMat,tailMat,sirenRed,sirenBlue,ambRed,ambWhite});
   hoverRoadVehicle(v, kind==='bicycle'||kind==='motorcycle' ? 0.35 : 0.45);   // cars and bikes hover
   if(kind==='car')styleCar(v, style || randomCarStyle(), { headMat, tailMat });   // traffic is a mix of saloons, hatchbacks, SUVs, sports cars...
   vehicles.push(v);return v;
  }
  const g = new THREE.Group();
  scene.add(g);
  const isBus = kind === 'bus', isTank = kind === 'tank';
  const L = isBus ? 9 : isTank ? 5.6 : 4.2, W = isBus ? 2.5 : isTank ? 2.7 : 2;
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.35 });
  if (isTank) {
    mesh(new THREE.BoxGeometry(W, 0.9, L), paint, g).position.y = 0.75;   // hull
    const turret = mesh(new THREE.BoxGeometry(1.5, 0.6, 1.9), paint, g); turret.position.set(0, 1.5, -0.3);
    const barrel = mesh(new THREE.CylinderGeometry(0.1, 0.11, 3.2, 8), 0x2a2d26, turret); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0, -2.3);
    const trackMat = new THREE.MeshStandardMaterial({ color: 0x1c1c1c, roughness: 0.9 });
    for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.5, 0.65, L), trackMat, g).position.set(s * (W / 2 + 0.05), 0.4, 0);
    const wheels = [];
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
      const pivot = new THREE.Group(); pivot.position.set(s * (W / 2 + 0.05), 0.4, L / 2 - 0.8 - i * (L - 1.2) / 3);
      g.add(pivot);
      const wheel = new THREE.Mesh(tyreGeo, tyreMat); wheel.rotation.z = Math.PI / 2; wheel.scale.set(0.8, 0.5, 0.8); pivot.add(wheel);
      wheels.push(pivot);
    }
    const v = { kind, group: g, wheels, speed: 0, radius: 2.6, length: L, maxSpeed: 26, ai: null, passengers: null };
    vehicles.push(v);
    return v;
  }
  if (isBus) {
    mesh(new THREE.BoxGeometry(W, 2.6, L), paint, g).position.y = 1.65;
    for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.04, 0.8, L - 1.2), glassMat, g).position.set(s * (W / 2 + 0.01), 2.2, -0.3);
    mesh(new THREE.BoxGeometry(W - 0.3, 1.0, 0.04), glassMat, g).position.set(0, 2.1, L / 2 + 0.01);
    mesh(new THREE.BoxGeometry(W + 0.02, 0.35, L + 0.02), 0xf2f2f2, g).position.y = 1.0;            // white stripe
    mesh(new THREE.BoxGeometry(0.05, 2.0, 1.2), glassMat, g).position.set(W / 2 + 0.02, 1.4, L / 2 - 1.5); // door (kerb side)
  } else {
    mesh(new RoundedBoxGeometry(W, 0.6, L, 2, .08), paint, g).position.y = 0.6;
    const cabin=mesh(new RoundedBoxGeometry(1.76,.62,2.1,2,.06),glassMat,g);cabin.position.set(0,1.2,-.25);const vertices=cabin.geometry.attributes.position;for(let i=0;i<vertices.count;i++)if(vertices.getY(i)>0){vertices.setX(i,vertices.getX(i)*.83);vertices.setZ(i,vertices.getZ(i)*.8);}vertices.needsUpdate=true;cabin.geometry.computeVertexNormals();
    mesh(new RoundedBoxGeometry(1.48,.08,1.65,1,.035),paint,g).position.set(0,1.52,-.25);
    mesh(new RoundedBoxGeometry(1.9,.18,1.15,1,.05),paint,g).position.set(0,.89,1.35);
    for (const z of [2.15, -2.15]) mesh(new THREE.BoxGeometry(2.04, 0.25, 0.2), 0x222222, g).position.set(0, 0.45, z);
  }
  for (const s of [-1, 1]) {
    mesh(new THREE.BoxGeometry(0.42, 0.15, 0.05), headMat, g).position.set(s * (W / 2 - 0.35), isBus ? 0.9 : 0.72, L / 2 + 0.01);
    mesh(new THREE.BoxGeometry(0.42, 0.12, 0.05), tailMat, g).position.set(s * (W / 2 - 0.35), isBus ? 0.9 : 0.72, -L / 2 - 0.01);
  }
  const wheels = [];
  for (const z of isBus ? [L / 2 - 1.6, -L / 2 + 1.8] : [1.3, -1.3]) for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * (W / 2 + 0.05), 0.4, z);
    g.add(pivot);
    const tyre = new THREE.Mesh(tyreGeo, tyreMat); tyre.rotation.z = Math.PI / 2; pivot.add(tyre);
    const hub = new THREE.Mesh(hubGeo, hubMat); hub.rotation.z = Math.PI / 2; pivot.add(hub);
    wheels.push(pivot);
  }
  if (kind === 'police') {
    mesh(new THREE.BoxGeometry(0.5, 0.15, 0.3), sirenRed, g).position.set(0.3, 1.6, -0.25);
    mesh(new THREE.BoxGeometry(0.5, 0.15, 0.3), sirenBlue, g).position.set(-0.3, 1.6, -0.25);
    mesh(new THREE.BoxGeometry(2.02, 0.12, 4.22), 0x1e3799, g).position.y = 0.7;
  }
  if (kind === 'ambulance') {
    mesh(new THREE.BoxGeometry(0.5, 0.15, 0.9), ambRed, g).position.set(0.3, 1.6, -0.25);
    mesh(new THREE.BoxGeometry(0.5, 0.15, 0.9), ambWhite, g).position.set(-0.3, 1.6, -0.25);
    for (const s of [-1, 1]) {
      const cross = new THREE.Group(); cross.position.set(s * (W / 2 + 0.005), 0.75, -0.25);
      cross.rotation.y = s * Math.PI / 2;
      mesh(new THREE.BoxGeometry(0.2, 0.7, 0.02), ambCrossMat, cross);
      mesh(new THREE.BoxGeometry(0.7, 0.2, 0.02), ambCrossMat, cross);
      g.add(cross);
    }
    mesh(new THREE.BoxGeometry(2.02, 0.12, 2.2), 0xcc2b2b, g).position.set(0, 0.7, -L / 2 + 1.1);
  }
  const v = { kind, group: g, wheels, speed: 0, radius: isBus ? 2.6 : 1.8, length: L,
              maxSpeed: isBus ? 24 : kind === 'police' || kind === 'ambulance' ? 85 : 75, ai: null, passengers: isBus ? [] : null };
  if(kind==='car'||kind==='police')detailVehicle(v,kind==='police'?'police':'standard');
  if (kind !== 'tank') hoverRoadVehicle(v, isBus ? 0.4 : 0.45);   // buses and cars hover
  vehicles.push(v);
  return v;
}

// Road network: an intersection every 40m. Traffic drives on the LEFT, like in the UK.
const LANE = ROAD_LAYOUT.carLane;
const nodePos = (i, j) => new THREE.Vector3(i * 40, 0, j * 40);
function nextNode(cur, prev) {
  const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([di, dj]) => [cur[0] + di, cur[1] + dj])
    .filter(([i, j]) => i >= -4 && i <= 4 && j >= -4 && j <= 4 && !(prev && i === prev[0] && j === prev[1]));
  const open = roadWear?.crews ? opts.filter(o => !townWorks(cur, o)) : opts;   // (not down a street where the road is being mended)
  return pick(open.length ? open : opts);
}
const nearestNode = p => [clamp(Math.round(p.x / 40), -4, 4), clamp(Math.round(p.z / 40), -4, 4)];
// the next junction on the way to `goal` (a police car sent to you follows the streets, it doesn't fly straight)
function towardNode(cur, prev, goal) {
  const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([di, dj]) => [cur[0] + di, cur[1] + dj]).filter(([i, j]) => i >= -4 && i <= 4 && j >= -4 && j <= 4);
  const score = ([i, j]) => Math.abs(i - goal[0]) + Math.abs(j - goal[1]) + (prev && i === prev[0] && j === prev[1] ? 0.5 : 0);
  return opts.sort((a, b) => score(a) - score(b))[0];
}
const policeTarget = () => inCar && driving ? driving.group.position : player.position;
function laneFrame(ai) {
  const A = nodePos(...ai.from);
  const dir = nodePos(...ai.to).sub(A).normalize();
  const left = new THREE.Vector3(dir.z, 0, -dir.x);
  const pos=A.clone().addScaledVector(dir,ai.s).addScaledVector(left,LANE);for(const [x,z]of ROUNDABOUT_CENTRES){const dx=pos.x-x,dz=pos.z-z,d=Math.hypot(dx,dz);if(d<6.5&&d>.01){pos.x=x+dx/d*6.5;pos.z=z+dz/d*6.5;}}return {A,dir,left,pos};
}

// Bus route (a loop of intersections) and the bus stops along it
const BUS_ROUTE = [[-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [2, 0], [2, 1], [1, 1], [0, 1], [-1, 1], [-2, 1], [-2, 0]];
const BUS_STOP_SEGS = [1, 4, 7, 10];
const busStops = [];
const busSignTex = makeTex(64, 48, g => {
  g.fillStyle = '#1e5bd8'; g.fillRect(0, 0, 64, 48);
  g.fillStyle = '#fff'; g.font = 'bold 22px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('BUS', 32, 25);
});
const shelterGlass = new THREE.MeshStandardMaterial({ color: 0xaad4ee, transparent: true, opacity: 0.35, roughness: 0.1 });
for (const seg of BUS_STOP_SEGS) {
  const A = nodePos(...BUS_ROUTE[seg]), B = nodePos(...BUS_ROUTE[(seg + 1) % BUS_ROUTE.length]);
  const dir = B.clone().sub(A).normalize(), left = new THREE.Vector3(dir.z, 0, -dir.x);
  const mid = A.clone().lerp(B, 0.5);
  const face = Math.atan2(-left.x, -left.z);   // shelter faces the road
  const g = new THREE.Group();
  g.position.copy(mid).addScaledVector(left, 6.0);
  g.position.y = CURB;
  g.rotation.y = face;
  scene.add(g);
  mesh(new THREE.BoxGeometry(3, 2.2, 0.06), shelterGlass, g).position.set(0, 1.2, -0.4);
  mesh(new THREE.BoxGeometry(3.2, 0.08, 1.0), poleMat, g).position.set(0, 2.35, -0.05);
  for (const x of [-1.5, 1.5]) mesh(new THREE.BoxGeometry(0.08, 2.35, 0.08), poleMat, g).position.set(x, 1.17, -0.4);
  mesh(new THREE.BoxGeometry(2.4, 0.08, 0.4), woodMatPlain, g).position.set(0, 0.45, -0.2);
  mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.8, 6), poleMat, g).position.set(1.9, 1.4, 0.2);
  mesh(new THREE.BoxGeometry(0.6, 0.45, 0.05), new THREE.MeshStandardMaterial({ map: busSignTex }), g).position.set(1.9, 2.75, 0.2);
  g.updateMatrixWorld(true);
  const benchWorld = g.localToWorld(new THREE.Vector3(0, 0.45, -0.2));
  sitSpots.push({ x: benchWorld.x, z: benchWorld.z, yaw: face, seatY: benchWorld.y + 0.04, label: 'Sit on bench' });
  busStops.push({ seg, wait: mid.clone().addScaledVector(left, 5.4).setY(CURB), face, waiting: [] });
}

function spawnTraffic(kind, color, route) {
  const v = makeVehicle(kind, color);
  const idx = route ? Math.floor(Math.random() * route.length) : 0;
  const from = route ? route[idx] : [-4 + Math.floor(Math.random() * 9), -4 + Math.floor(Math.random() * 9)];
  const to = route ? route[(idx + 1) % route.length] : nextNode(from, null);
  v.ai = { from, to, prev: null, s: Math.random() * 30, cruise: kind === 'bus' ? 8 : 8 + Math.random() * 4, route, routeIdx: idx,
           stopTimer: 0, stopped: false, chasing: false, blockedT: 0, ignoreT: 0, ramCd: 0 };
  const f = laneFrame(v.ai);
  v.group.position.copy(f.pos);
  v.group.rotation.y = Math.atan2(f.dir.x, f.dir.z);
  return v;
}
const CAR_COLORS = [0x2e86de, 0xf5f6fa, 0x2d3436, 0xe17055, 0x00b894, 0xfdcb6e, 0x6c5ce7, 0xb2bec3, 0x0a3d62, 0x833471];
for (let i = 0; i < 22; i++) spawnTraffic('car', pick(CAR_COLORS));   // the town grid (more of them: it was too quiet)
for (let i = 0; i < 2; i++) spawnTraffic('police', 0xf5f6fa);
for (let i = 0; i < 2; i++) spawnTraffic('bus', 0x8b1a2b, BUS_ROUTE);

const myCar = makeVehicle('car', 0xd63031, 'saloon');    // your own car, parked on the drive
myCar.group.position.set(12.4, CURB, 14.4);   // parked on the driveway, inside the gate
myCar.group.rotation.y = Math.PI;

const headlight = new THREE.SpotLight(0xfff2cc, 0, 45, 0.55, 0.6, 1.5);
scene.add(headlight, headlight.target);
// Real car controls: gear selector / manual gears, lights, indicators, hazards, horn, dashboard.
// Flashlight: V turns it on and off (or the torch button on touch screens).
const flashlight = new THREE.SpotLight(0xfff4dc, 0, 38, 0.42, 0.55, 1.3);
flashlight.userData.keepLight = true; scene.add(flashlight, flashlight.target);
let flashlightOn = false;
function toggleFlashlight() { flashlightOn = !flashlightOn; toast(flashlightOn ? 'Flashlight on (V to turn it off).' : 'Flashlight off.'); $('torchBtn')?.classList.toggle('on', flashlightOn); }
const _fwd = new THREE.Vector3();
function updateFlashlight() {
  const xo = $('exoBtn'); if (xo) { const w = !!military?.wearing; if ((xo.style.display !== 'none') !== w) xo.style.display = w ? '' : 'none'; if (!xo.onclick) xo.onclick = () => military?.takeOff(); }
  for (const id of ['torchBtn', 'taxiBtn']) { const el = $(id); if (el && el.style.display !== 'none') el.style.visibility = inCar || !canAct() ? 'hidden' : 'visible'; }   // no torch or taxi call while you're in a vehicle
  const tb = $('torchBtn'); if (tb && tb.style.display === 'none') { tb.style.display = ''; tb.onclick = toggleFlashlight; const xb = $('taxiBtn'); if (xb) { xb.style.display = ''; xb.onclick = () => { if (!inCar) cityServices?.callTaxi(player.position.clone()); }; } const hb = $('cityBtn'); if (hb) { hb.style.display = ''; hb.onclick = () => society?.openHall(); } const ib = $('idBtn'); if (ib && isOwner()) { ib.style.display = ''; ib.onclick = () => worldIds?.open(); } }
  flashlight.intensity = flashlightOn && !inCar ? 90 : 0;
  if (!flashlightOn) return;
  camera.getWorldDirection(_fwd);
  flashlight.position.set(player.position.x, player.position.y + 1.45, player.position.z);
  flashlight.target.position.set(player.position.x + _fwd.x * 12, player.position.y + 1.2 + _fwd.y * 12, player.position.z + _fwd.z * 12);
}
const chargers = buildChargers({ scene, colliders, interactables, groundY, toast, makeTex });
let playersFm = null, radio = null;   // the car radio, the phone's Music app and the pub's jukebox (radio.js)
const carControls = createCarControls({ headlight, headMat, tailMat, toast: m => toast(m), isAuto: () => transmissionAuto, radio: () => radio?.open('car'), nightGlow: () => lastNightGlow });

// Planes circling over the city
const planes = [];
const planeMat = new THREE.MeshStandardMaterial({ color: 0xf5f6fa, roughness: 0.5, fog: false });
const planeTailMat = new THREE.MeshStandardMaterial({ color: 0x0652dd, roughness: 0.5, fog: false });
for (let i = 0; i < 3; i++) {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
  add(new THREE.CylinderGeometry(1, 0.8, 16, 12), planeMat, 0, 0, 0).rotation.x = Math.PI / 2;
  add(new THREE.SphereGeometry(1, 12, 8), planeMat, 0, 0, 8).scale.z = 1.8;
  add(new THREE.BoxGeometry(20, 0.3, 3), planeMat, 0, 0, 0.5);
  add(new THREE.BoxGeometry(7, 0.25, 1.8), planeMat, 0, 0, -7);
  add(new THREE.BoxGeometry(0.25, 3.2, 2.4), planeTailMat, 0, 1.8, -7);
  const light = add(new THREE.SphereGeometry(0.4, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3333, fog: false }), 0, 3.5, -7.5);
  scene.add(g);
  g.position.set(-665-i*26,1,-30);g.rotation.y=Math.PI/2;
  planes.push({ g, light, r: 160 + i * 50, h: 100 + i * 25, a: i * 2.1, spd: (0.05 + i * 0.01) * (i % 2 ? -1 : 1) });
}
// =====================================================================
// HARBOUR: sea to the south, a beach, a pier, ships sailing past, and a boat you can drive
// =====================================================================
const SEA_Z = 187;
const PIER = new THREE.Vector3(20, CURB, 200);
// The beach starts where your plane is parked (x 60) and runs east to Anthos Bay. West of the plane, along the
// port and out to the bay's west end, the shore is a concrete quay with a sea wall: no sand there.
const BEACH_X0 = 60;
const beach = mesh(new THREE.PlaneGeometry(300 - BEACH_X0, SEA_Z - 165), sandMat);
beach.rotation.x = -Math.PI / 2;
beach.position.set((BEACH_X0 + 300) / 2, 0.01, (165 + SEA_Z) / 2);
beach.castShadow = false;
{ const quay = mesh(new THREE.PlaneGeometry(BEACH_X0 + 300, SEA_Z - 165), new THREE.MeshStandardMaterial({ color: 0x9a9c98, roughness: 0.95 })); quay.rotation.x = -Math.PI / 2; quay.position.set((BEACH_X0 - 300) / 2, 0.012, (165 + SEA_Z) / 2); quay.castShadow = false;
  // the sea wall along the water's edge (gaps where the port's docks, the pier and the river bridge run out to sea), with a rail
  for (const [a, b] of [[-300, -212], [-48, BRIDGE_X - BRIDGE_HALF_W - 1], [BRIDGE_X + BRIDGE_HALF_W + 1, 17], [23, BEACH_X0]]) { box(b - a, 0.9, 0.6, (a + b) / 2, 0.45, SEA_Z - 0.3, 0xb8b6ae); box(b - a, 0.06, 0.08, (a + b) / 2, 1.45, SEA_Z - 0.3, 0x3a4048, false); for (let x = a + 1; x < b; x += 3) box(0.06, 0.6, 0.06, x, 1.15, SEA_Z - 0.3, 0x3a4048, false); } }
const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 900 - SEA_Z), new THREE.MeshStandardMaterial({ color: 0x2a7ab8, roughness: 0.15, metalness: 0.1 }));
sea.rotation.x = -Math.PI / 2;
sea.position.set(0, 0.03, (SEA_Z + 900) / 2);
sea.receiveShadow = true;
scene.add(sea);
box(4, 0.3, 41, PIER.x, 0, 185.5, woodMatPlain, false);
for (let z = 168; z <= 204; z += 4) for (const s of [-1, 1]) box(0.25, 1.2, 0.25, PIER.x + s * 1.9, -0.3, z, 0x5a3d26, false);
// Water can be entered from any beach edge or dock.

// =====================================================================
// BRIDGE + RIVERSIDE: a drivable crossing over the water to a second,
// smaller settlement on the far shore. groundY() already carves out the
// deck's footprint from the "always drown" water zone above.
// =====================================================================
function signboard(text, x, y, z, width = 10, colour = '#15364a') {
  const texture = makeTex(1024, 128, g => {
    g.fillStyle = colour; g.fillRect(0, 0, 1024, 128);
    g.fillStyle = '#ffffff'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 512, 64, 970);
  });
  const mat = new THREE.MeshBasicMaterial({ map: texture });
  // Signs used to be 10-16 m wide; they're now a sensible size (about half, max 7 m).
  width = Math.min(7, width * 0.5);
  const geo = new THREE.PlaneGeometry(width, width / 8);
  const front = new THREE.Mesh(geo, mat); front.position.set(x, y, z); scene.add(front);
  const back = new THREE.Mesh(geo, mat); back.position.set(x, y, z); back.rotation.y = Math.PI; scene.add(back);
}
{
  const midZ = (BRIDGE_Z0 + BRIDGE_Z1) / 2, len = BRIDGE_Z1 - BRIDGE_Z0;
  // The middle stretch is a real bascule lift (two leaves on four posts) that
  // raises for ship traffic — see updateBridgeLift(). Everything outside the
  // gap is a normal fixed deck.
  box(BRIDGE_HALF_W * 2, 0.6, GAP0 - BRIDGE_RAMP_A.z1, BRIDGE_X, BRIDGE_Y - 0.3, (BRIDGE_RAMP_A.z1 + GAP0) / 2, 0x5c5c5c, false);
  box(BRIDGE_HALF_W * 2, 0.6, BRIDGE_RAMP_R.z0 - GAP1, BRIDGE_X, BRIDGE_Y - 0.3, (GAP1 + BRIDGE_RAMP_R.z0) / 2, 0x5c5c5c, false);
  // the two approach ramps (deck and both railings), sloping down to the street at each end
  for (const [z0, z1, y0, y1] of [[BRIDGE_RAMP_A.z0, BRIDGE_RAMP_A.z1, BRIDGE_RAMP_A.y0, BRIDGE_Y], [BRIDGE_RAMP_R.z0, BRIDGE_RAMP_R.z1, BRIDGE_Y, BRIDGE_RAMP_R.y1]]) {
    const run = z1 - z0, rise = y1 - y0, tilt = -Math.atan2(rise, run), len = Math.hypot(run, rise), mid = (z0 + z1) / 2, top = (y0 + y1) / 2;
    const slab = box(BRIDGE_HALF_W * 2, 0.6, len, BRIDGE_X, top - 0.3, mid, 0x5c5c5c, false); slab.rotation.x = tilt;
    for (const side of [-1, 1]) { const rail = box(0.3, 1.1, len, BRIDGE_X + side * (BRIDGE_HALF_W - 0.2), top + 0.55, mid, 0x3a3f45, false); rail.rotation.x = tilt; }
  }
  const leafLen = (GAP1 - GAP0) / 2, leafGeo = new THREE.BoxGeometry(BRIDGE_HALF_W * 2, 0.6, leafLen), leafMat = new THREE.MeshStandardMaterial({ color: 0x5c5c5c });
  bridgeLeafNorth = new THREE.Group(); bridgeLeafNorth.position.set(BRIDGE_X, BRIDGE_Y - 0.3, GAP0); scene.add(bridgeLeafNorth);
  const leafNorthMesh = new THREE.Mesh(leafGeo, leafMat); leafNorthMesh.position.z = leafLen / 2; bridgeLeafNorth.add(leafNorthMesh);
  bridgeLeafSouth = new THREE.Group(); bridgeLeafSouth.position.set(BRIDGE_X, BRIDGE_Y - 0.3, GAP1); scene.add(bridgeLeafSouth);
  const leafSouthMesh = new THREE.Mesh(leafGeo, leafMat); leafSouthMesh.position.z = -leafLen / 2; bridgeLeafSouth.add(leafSouthMesh);
  // Four posts, hazard-striped red/white — standing in the way isn't blocked, it's just a warning.
  const postMat = new THREE.MeshStandardMaterial({ color: 0xb8302a, emissive: 0x4a0000, emissiveIntensity: 0.5, roughness: 0.4 });
  for (const pz of [GAP0, GAP1]) for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 9, 10), postMat);
    post.position.set(BRIDGE_X + side * (BRIDGE_HALF_W + 1), BRIDGE_Y + 4, pz); scene.add(post);
    bridgePostLights.push(post.material);
    for (let y = 1; y < 8; y += 1.6) box(0.47, 0.5, 0.47, post.position.x, BRIDGE_Y + y, pz, y % 3.2 < 1.6 ? 0xffffff : 0xb8302a, false);
  }
  // Amber warning strips at both approach edges of the gap — lit up while the bridge isn't flat.
  for (const pz of [GAP0 - 1.5, GAP1 + 1.5]) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(BRIDGE_HALF_W * 2 - 1, 0.8), new THREE.MeshBasicMaterial({ color: 0xffb703, transparent: true, opacity: 0 }));
    strip.rotation.x = -Math.PI / 2; strip.position.set(BRIDGE_X, BRIDGE_Y + 0.05, pz); scene.add(strip);
    bridgeWarnStrips.push(strip);
  }
  for (const side of [-1, 1]) {
    // (both railings run the whole way: the spur to Poison Land's island went when Poison Land was buried)
    const runs = [[BRIDGE_Z0, BRIDGE_Z1]];
    for (const [z0, z1] of runs) {
      { const a = Math.max(z0, BRIDGE_RAMP_A.z1), b = Math.min(z1, BRIDGE_RAMP_R.z0); if (b > a) box(0.3, 1.1, b - a, BRIDGE_X + side * (BRIDGE_HALF_W - 0.2), BRIDGE_Y + 0.55, (a + b) / 2, 0x3a3f45, false); }   // (the ramps have their own sloping railings)
      // Thin collider strip along each railing so you can't walk/drive off the edge into the water.
      // (on the Riverside end it runs on along the ramp's railing to the gate post, so the ramp has no open side)
      colliders.push({ minX: BRIDGE_X + side * (BRIDGE_HALF_W - 0.1) - 0.2, maxX: BRIDGE_X + side * (BRIDGE_HALF_W - 0.1) + 0.2, minZ: z0, maxZ: z1 === BRIDGE_Z1 ? RIVERSIDE_WALL.z0 - 0.3 : z1 });
    }
    for (let z = BRIDGE_Z0 + 10; z < BRIDGE_Z1; z += 24) addLampSpot(BRIDGE_X + side * (BRIDGE_HALF_W - 0.7), BRIDGE_Y, z);
  }
  for (let z = BRIDGE_Z0 + 30; z < BRIDGE_Z1; z += 60) for (const side of [-1, 1])
    box(1.4, 15, 1.4, BRIDGE_X + side * 4, BRIDGE_Y - 7.5, z, 0x6d6d6d, false);
  signboard('RIVER BRIDGE — MERGE AHEAD', BRIDGE_X, BRIDGE_Y + 2.2, BRIDGE_Z0 - 3, 10);
}
const BRIDGE_CYCLE = 90, BRIDGE_RAISE_TIME = 4, BRIDGE_STAY_UP = 16, BRIDGE_MAX_ANGLE = Math.PI / 2.15;
// The level crossing where the intercity line (z 155) crosses the road to the Riverside bridge (x 0), as at a real
// one: a half-barrier on the left of each approach, twin red lights that flash while a train is near, and traffic
// that stops at the stop line when the barriers are down (not just when the train is already across the road).
const XING = { x: BRIDGE_X, z: 155, half: BRIDGE_HALF_W, warn: 60, stopS: 149, stopN: 161 };
const xing = { down: false, arm: 0, arms: [], lamps: [] };
{
  const mkLamp = () => new THREE.MeshStandardMaterial({ color: 0x3a0a0a, emissive: 0xff1a1a, emissiveIntensity: 0 });
  // south approach (traffic heading north, +z): barrier on the east side; north approach (heading south): west side
  for (const [side, z, face] of [[1, XING.stopS - 0.6, 0], [-1, XING.stopN + 0.6, Math.PI]]) {
    const px = XING.x + side * (XING.half + 0.9);
    box(0.3, 1.2, 0.3, px, CURB + 0.6, z, 0xdcdcdc, false);   // barrier post
    const pivot = new THREE.Group(); pivot.position.set(px, CURB + 1.05, z); scene.add(pivot);
    const arm = box(XING.half + 0.4, 0.14, 0.14, 0, 0, 0, 0xffffff, false); scene.remove(arm); pivot.add(arm); arm.position.x = -side * (XING.half + 0.4) / 2;
    for (let i = 0; i < 4; i++) { const band = box((XING.half + 0.4) / 8, 0.15, 0.15, 0, 0, 0, 0xd62828, false); scene.remove(band); pivot.add(band); band.position.x = -side * (i * 2 + 0.5) * (XING.half + 0.4) / 8; }
    xing.arms.push({ pivot, side });
    // the light post: a St Andrew's cross and two red lamps facing oncoming traffic
    const lx = XING.x + side * (XING.half + 1.6);
    box(0.16, 3.2, 0.16, lx, CURB + 1.6, z, 0x2b2f33, false);
    for (const a of [Math.PI / 4, -Math.PI / 4]) { const bar = box(1.2, 0.14, 0.04, lx, CURB + 3, z + (face ? 0.1 : -0.1), 0xffffff, false); bar.rotation.z = a; }
    for (const dx of [-0.32, 0.32]) { const m = mkLamp(); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 14), m); l.rotation.x = Math.PI / 2; l.position.set(lx + dx, CURB + 2.25, z + (face ? 0.12 : -0.12)); scene.add(l); xing.lamps.push({ m, dx }); }
  }
}
function updateLevelCrossing(dt) {
  const train = transport?.services?.find(s => s.name === 'Train');
  xing.down = !!train && Math.abs(train.g.position.x - XING.x) < (train.length || 32) / 2 + XING.warn;   // (its platforms at x -100 and 78 are further off than that)
  xing.arm += ((xing.down ? 1 : 0) - xing.arm) * Math.min(1, dt * 1.5);
  for (const a of xing.arms) a.pivot.rotation.z = -a.side * (1 - xing.arm) * (Math.PI / 2 - 0.05);   // up = vertical, down = across the lane
  const blink = Math.floor(performance.now() / 500) % 2;
  for (const l of xing.lamps) l.m.emissiveIntensity = xing.down ? ((l.dx < 0) === !!blink ? 3 : 0) : 0;
}
function updateBridgeLift(dt) {
  bridgeLiftT += dt;
  if (bridgeLiftState === 'down' && (ships.concat(vehicles.filter(v=>v.kind==='boat').map(v=>({x:v.group.position.x,z:v.group.position.z,length:v.length}))).some(s=>shipNeedsBridge(s,BRIDGE_X,GAP0,GAP1))||navy?.vessels.some(v=>v.depth<5&&shipNeedsBridge({x:v.g.position.x,z:v.g.position.z,length:v.length},BRIDGE_X,GAP0,GAP1)))) { bridgeLiftState = 'raising'; bridgeLiftT = 0; toast('A ship is approaching — the bridge is raising!'); }
  else if (bridgeLiftState === 'raising' && bridgeLiftT > BRIDGE_RAISE_TIME) { bridgeLiftState = 'up'; bridgeLiftT = 0; }
  else if (bridgeLiftState === 'up' && bridgeLiftT > BRIDGE_STAY_UP && !ships.concat(vehicles.filter(v=>v.kind==='boat').map(v=>({x:v.group.position.x,z:v.group.position.z,length:v.length}))).some(s=>shipNeedsBridge(s,BRIDGE_X,GAP0,GAP1))&&!navy?.vessels.some(v=>v.depth<5&&shipNeedsBridge({x:v.g.position.x,z:v.g.position.z,length:v.length},BRIDGE_X,GAP0,GAP1))) { bridgeLiftState = 'lowering'; bridgeLiftT = 0; }
  else if (bridgeLiftState === 'lowering' && bridgeLiftT > BRIDGE_RAISE_TIME) { bridgeLiftState = 'down'; bridgeLiftT = 0; toast('The bridge has lowered — the road is clear.'); }
  bridgeLiftAngle = bridgeLiftState === 'raising' ? (bridgeLiftT / BRIDGE_RAISE_TIME) * BRIDGE_MAX_ANGLE
    : bridgeLiftState === 'up' ? BRIDGE_MAX_ANGLE
    : bridgeLiftState === 'lowering' ? (1 - bridgeLiftT / BRIDGE_RAISE_TIME) * BRIDGE_MAX_ANGLE : 0;
  for(const b of liftPlaneBlocks){b.top=BRIDGE_Y+Math.sin(bridgeLiftAngle)*8+.4;if(b.side===1)b.maxZ=GAP0+Math.cos(bridgeLiftAngle)*8;else b.minZ=GAP1-Math.cos(bridgeLiftAngle)*8;}
  if (bridgeLeafNorth) { bridgeLeafNorth.rotation.x = -bridgeLiftAngle; bridgeLeafSouth.rotation.x = bridgeLiftAngle; }
  const warn = bridgeLiftState !== 'down';
  const pulse = warn ? 0.5 + Math.sin(performance.now() / 150) * 0.5 : 0;
  for (const m of bridgePostLights) m.emissiveIntensity = 0.5 + pulse * 2.5;
  for (const s of bridgeWarnStrips) s.material.opacity = pulse * 0.85;
}
// Ship control office at the bridge's north corner — real ships need the channel
// kept clear, so this is where passage requests would be handled.
{
  const ox = BRIDGE_X + BRIDGE_HALF_W + 7, oz = BRIDGE_Z0 + 6;
  box(6, 4.5, 6, ox, 2.25, oz, 0xdfe6ea);
  box(6.4, 0.3, 6.4, ox, 4.65, oz, 0x3a4652, false);
  signboard('BRIDGE CONTROL OFFICE', ox, 5.2, oz - 3.1, 7);
  interactables.push({ pos: new THREE.Vector3(ox, 0, oz - 3.5), r: 2.5, label: 'Check bridge control office',
    action: () => toast('No ships currently require passage — the channel is clear.') });
}
// Riverside: a smaller, gated settlement across the bridge for the ultra-rich —
// built with the same generators as the main town so it's consistent in style,
// just smaller, fenced off, and with pale stone paving instead of lawn (the
// green read too much like the sea from a distance).
const marbleMat = new THREE.MeshStandardMaterial({ color: 0xe4ddc9, roughness: 0.55 });
for (let cx = -2; cx <= 1; cx++) for (let cz = 16; cz <= 18; cz++) {
  if(cz===18&&[-2,-1,1].includes(cx)||cx===1&&cz===16)continue;
  const x0 = cx * 40 + 20, z0 = cz * 40 + 20;
  pavement(x0, z0, marbleMat);
  for (const [ox, oz] of [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]]) {
    if (rand() < 0.15) { addTree(x0 + ox, z0 + oz, 1.2); continue; }
    addBuilding(x0 + ox, z0 + oz, Math.sign(ox), Math.sign(oz));
  }
}
// Perimeter wall with a single gated entrance lined up with the bridge.
{
  const gateHalf = BRIDGE_HALF_W, wallH = 3, wallMatRiver = 0xcfc6ab;   // as wide as the bridge that lands here: its railings end on the gate posts
  // north wall, split either side of the gate
  const W = RIVERSIDE_WALL, wx = (W.x1 - W.x0) / 2 - gateHalf;
  box(wx, wallH, 0.6, (W.x0 - gateHalf) / 2, wallH / 2, W.z0, wallMatRiver);
  box(wx, wallH, 0.6, (W.x1 + gateHalf) / 2, wallH / 2, W.z0, wallMatRiver);
  box(0.6, wallH, W.z1 - W.z0, W.x0, wallH / 2, (W.z0 + W.z1) / 2, wallMatRiver);
  box(0.6, wallH, W.z1 - W.z0, W.x1, wallH / 2, (W.z0 + W.z1) / 2, wallMatRiver);
  box(W.x1 - W.x0, wallH, 0.6, (W.x0 + W.x1) / 2, wallH / 2, W.z1, wallMatRiver);
  for (const s of [-1, 1]) box(0.5, wallH + 1, 0.5, s * gateHalf, (wallH + 1) / 2, W.z0, 0x8c8162, false);
}
signboard('RIVERSIDE ESTATES — PRIVATE', BRIDGE_X, BRIDGE_Y + 2.4, RIVERSIDE_WALL.z0 - 1, 13, '#4a3b1d');

// =====================================================================
// ASHFORD CAPITAL: reached via the other (previously unconnected) bridge —
// a full district, bigger than Riverside, built around a central Capitol.
// =====================================================================
const CAPITAL_CX = (CAPITAL_X0 + CAPITAL_X1) / 2, CAPITAL_CZ = (CAPITAL_Z0 + CAPITAL_Z1) / 2;
for (let cx = 3; cx <= 10; cx++) for (let cz = 17; cz <= 22; cz++) {
  if(cz===22&&[3,4,5].includes(cx)||cx===10&&cz===20)continue;
  const x0 = cx * 40 + 20, z0 = cz * 40 + 20;
  if(x0===300&&z0===900)continue;
  if(x0===420&&[700,740].includes(z0))continue;
  if ([340,380].includes(x0) && [740,780,860].includes(z0)) continue;
  if (Math.hypot(x0 - CAPITAL_CX, z0 - CAPITAL_CZ) < 36) continue;   // leave the central plaza for the Capitol itself
  if (Math.abs(x0 - 220) < 55 && z0 < 740) continue;   // keep a real clear plaza at the bridge's mouth, not houses pressed right up against it
  if (x0 === 220 && z0 === 740) continue;   // the harbour bridge comes down right here: no block on top of its road, which runs on to the street
  pavement(x0, z0, lawnMat);
  for (const [ox, oz] of [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]]) {
    if (rand() < 0.1) { addTree(x0 + ox, z0 + oz, 1.1); continue; }
    addBuilding(x0 + ox, z0 + oz, Math.sign(ox), Math.sign(oz));
  }
}
// Central Capitol building — taller and grander than anything addBuilding() would
// generate way out here, since its auto-height only scales up near the origin.
{
  pavement(CAPITAL_CX, CAPITAL_CZ, paveMat);
  const domeMat = new THREE.MeshStandardMaterial({ color: 0xe8e2cf, roughness: 0.5 });
  box(26, 16, 20, CAPITAL_CX, 8, CAPITAL_CZ, domeMat);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
  dome.position.set(CAPITAL_CX, 16, CAPITAL_CZ); scene.add(dome); camBlockers.push(dome);
  for (let i = -4; i <= 4; i++) box(1.1, 10, 1.1, CAPITAL_CX + i * 2.4, 5, CAPITAL_CZ - 10.2, 0xf0ead9, false);
  colliders.push({ minX: CAPITAL_CX - 13, maxX: CAPITAL_CX + 13, minZ: CAPITAL_CZ - 10, maxZ: CAPITAL_CZ + 10 });
  planeBlocks.push({ minX: CAPITAL_CX - 13, maxX: CAPITAL_CX + 13, minZ: CAPITAL_CZ - 10, maxZ: CAPITAL_CZ + 10, top: 20.5 });
  signboard('ASHFORD CAPITOL', CAPITAL_CX, 10, CAPITAL_CZ - 10.5, 14, '#2a2516');
}
signboard('ASHFORD CAPITAL', CAPITAL_CX, 3, CAPITAL_Z0 + 3, 16, '#1d2e1f');

// Riverside and the Capital had buildings but no actual road surface (the grass
// ground plane showed through), no street lamps and no traffic lights — the main
// town's road/lamp systems never extended out this far. Give them their own.
function addFlatRoad(x0, x1, z0, z1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshStandardMaterial({ color: 0x3a3c40, roughness: 0.95 }));
  m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.02, (z0 + z1) / 2); scene.add(m);
}
addFlatRoad(RIVERSIDE_X0, RIVERSIDE_X1, RIVERSIDE_Z0, RIVERSIDE_Z1);
addFlatRoad(CAPITAL_X0, CAPITAL_X1, CAPITAL_Z0, CAPITAL_Z1);
// (Two scripted cars used to shuttle back and forth along the middle of each bridge for ever, turning on the spot
// at each end and driving through anything in the way. The bridge traffic (bridge-traffic.js) drives both bridges in
// proper lanes, so they've gone.)

// =====================================================================
// MOUNTAINS: a backdrop range west of Riverside/the Capital, close enough to
// actually be visible through the fog. Real climbable terrain — groundY()
// ramps elevation up each cone's slope (see the `mountains` loop in there),
// matching the cone mesh exactly, so there's nothing to collide with on the
// way up; only the hand-built cave massif below gets real wall colliders.
// =====================================================================
{
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x6b6659, roughness: 1 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf2f3f0, roughness: 0.85 });
  for (let i = 0; i < 14; i++) {
    const x = -320 - rand() * 160, z = 600 + rand() * 340;   // kept west of x=-300 so it's never over the open water
    const h = 26 + rand() * 30, r = 48 + rand() * 42;        // gentle enough height:radius ratio to actually walk up
    const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), rockMat);
    peak.position.set(x, h / 2, z); peak.rotation.y = rand() * Math.PI; scene.add(peak); camBlockers.push(peak);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.4, h * 0.3, 7), snowMat);
    cap.position.set(x, h - h * 0.15, z); cap.rotation.y = peak.rotation.y; scene.add(cap);
    mountains.push({ x, z, r, h });
  }
  signboard('ASHFORD HIGHLANDS', -310, 5, 660, 14, '#2a2f33');

  // A real cave, dug into its own fixed rock massif rather than one of the
  // random decorative peaks above. A short tunnel (wall colliders either
  // side, open floor) leads back to a lit chamber with glowing crystals.
  const cvX = -400, cvZ = 760, mouthW = 4.4, tunnelLen = 18, chamberR = 9;
  // The massif the entrance is cut into — tall enough to read as a real hillside.
  mountains.push({ x: cvX, z: cvZ + 14, r: 60, h: 46 });
  const massif = new THREE.Mesh(new THREE.ConeGeometry(60, 46, 8), rockMat);
  massif.position.set(cvX, 23, cvZ + 14); scene.add(massif); camBlockers.push(massif);
  // Tunnel walls: two long rock slabs either side of the mouth, colliding so
  // the only way in (or out) is straight through the gap between them.
  for (const s of [-1, 1]) {
    box(1.6, 6, tunnelLen, cvX + s * (mouthW / 2 + 0.8), 3, cvZ + tunnelLen / 2, rockMat, true);
  }
  box(mouthW + 3.2, 0.6, tunnelLen + 1, cvX, 6.1, cvZ + tunnelLen / 2, rockMat, false);   // tunnel roof, visual only
  const crystalMat = new THREE.MeshStandardMaterial({ color: 0x6fc9e8, emissive: 0x2a9fd6, emissiveIntensity: 0.8, roughness: 0.3 });
  const chamberZ = cvZ + tunnelLen + chamberR * 1.3;   // comfortable clearance past the tunnel mouth before any scattered wall can appear
  for (let i = 0; i < 10; i++) {
    const a = rand() * Math.PI * 2, rr = chamberR * (0.5 + rand() * 0.5), wallH = 7 + rand() * 4;
    box(5 + rand() * 4, wallH, 5 + rand() * 4, cvX + Math.cos(a) * rr, wallH / 2, chamberZ + Math.sin(a) * rr, rockMat, true);
  }
  for (let i = 0; i < 6; i++) {
    const crystal = new THREE.Mesh(new THREE.ConeGeometry(0.3 + rand() * 0.3, 1.4 + rand() * 1.2, 5), crystalMat);
    crystal.position.set(cvX + (rand() - 0.5) * chamberR, 0.6, chamberZ + (rand() - 0.5) * chamberR);
    crystal.rotation.z = (rand() - 0.5) * 0.4;
    scene.add(crystal);
  }
  const caveLight = new THREE.PointLight(0x5fc0ff, 2.2, 24, 2); caveLight.position.set(cvX, 3, chamberZ); scene.add(caveLight);
  signboard('ASHFORD CAVE', cvX, 4.5, cvZ - 1.5, 10, '#1a2a33');
  // Forest at the foot of the mountains — a real start on the "forest with
  // bats/insects" request, not just two trees for show.
  for (let i = 0; i < 160; i++) addTree(-320 - rand() * 170, 590 + rand() * 360, 0.55 + rand() * rand() * 2.1);
}
const bats = [];
function addBat(x, z) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.05, 3), new THREE.MeshBasicMaterial({ color: 0x1a1a1a, side: THREE.DoubleSide }));
  scene.add(m);
  bats.push({ m, cx: x, cz: z, r: 6 + rand() * 10, h: 8 + rand() * 6, phase: rand() * 10, speed: 1 + rand() * 0.8 });
}
for (let i = 0; i < 12; i++) addBat(-350 - rand() * 100, 620 + rand() * 300);
function updateBats(dt) {
  for (const b of bats) {
    b.phase += b.speed * dt;
    const x = b.cx + Math.cos(b.phase) * b.r, z = b.cz + Math.sin(b.phase) * b.r;
    b.m.position.set(x, b.h + Math.sin(b.phase * 5) * 0.6, z);
    b.m.rotation.y = -b.phase; b.m.rotation.x = Math.sin(b.phase * 8) * 0.5;
  }
}
const forestInsects = [];
function addForestInsect(x, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 5), new THREE.MeshBasicMaterial({ color: 0xbfff80 }));
  scene.add(m);
  forestInsects.push({ m, cx: x, cz: z, phase: rand() * 10 });
}
for (let i = 0; i < 25; i++) addForestInsect(-320 - rand() * 170, 590 + rand() * 360);
function updateForestInsects(dt) {
  for (const f of forestInsects) {
    f.phase += dt * 2;
    const x = f.cx + Math.sin(f.phase) * 1.2, z = f.cz + Math.cos(f.phase * 1.4) * 1.2;
    f.m.position.set(x, groundY(x, z) + 0.8 + Math.sin(f.phase * 3) * 0.3, z);
  }
}
for (let cx = -1; cx <= 0; cx++) for (let cz = 16; cz <= 17; cz++) addTrafficLight(cx * 40 - 6.5, cz * 40 - 6.5, Math.PI * 0.75);
for (let cx = 5; cx <= 8; cx += 3) for (let cz = 18; cz <= 21; cz += 3) addTrafficLight(cx * 40 - 6.5, cz * 40 - 6.5, Math.PI * 0.75);

// National Museum, just off the Capitol plaza — guarded relics on display.
{
  const mx = CAPITAL_CX - 26, mz = CAPITAL_CZ + 20, mw = 22, md = 16, mh = 5;
  const wallCol = 0xe6ddc4;
  box(mw, 0.2, md, mx, 0.1, mz, 0xcdc3a0, false);
  camBlockers.push(box(mw, mh, 0.4, mx, mh / 2, mz - md / 2, wallCol));   // back wall only — the +z side stays open as the entrance
  camBlockers.push(box(0.4, mh, md, mx - mw / 2, mh / 2, mz, wallCol));
  camBlockers.push(box(0.4, mh, md, mx + mw / 2, mh / 2, mz, wallCol));
  const roof = box(mw + 1, 0.3, md + 1, mx, mh + 0.15, mz, 0xb0a580, false); camBlockers.push(roof);
  planeBlocks.push({ minX: mx - mw / 2, maxX: mx + mw / 2, minZ: mz - md / 2, maxZ: mz + md / 2, top: mh + 0.3 });
  colliders.push({ minX: mx - mw / 2, maxX: mx - mw / 2 + 0.4, minZ: mz - md / 2, maxZ: mz + md / 2 },
    { minX: mx + mw / 2 - 0.4, maxX: mx + mw / 2, minZ: mz - md / 2, maxZ: mz + md / 2 },
    { minX: mx - mw / 2, maxX: mx + mw / 2, minZ: mz - md / 2, maxZ: mz - md / 2 + 0.4 });
  // leave the +z side open as the entrance — no back wall collider there
  signboard('ASHFORD NATIONAL MUSEUM', mx, mh + 0.9, mz + md / 2 + 0.1, 14, '#2a2516');
  for (const [rx, rz] of [[-6, -3], [0, -3], [6, -3], [-6, 3], [6, 3]]) {
    const px = mx + rx, pz = mz + rz;
    box(1, 1, 1, px, 0.5, pz, 0x6d6456, false);
    const relic = new THREE.Mesh(new THREE.OctahedronGeometry(0.4), new THREE.MeshStandardMaterial({ color: pick([0xffd166, 0xc0a062, 0x8ecae6]), emissive: 0x332200, emissiveIntensity: 0.3, metalness: 0.6, roughness: 0.3 }));
    relic.position.set(px, 1.25, pz); scene.add(relic);
    addTask({ dur: 1e9, update: (dt, t) => { relic.rotation.y = t; } });
    const guard = makeHumanoid({ outfit: 0x2a3a4a, hair: 0x1a1a1a, pants: 0x1c242c });
    guard.rig.scale.setScalar(0.95);
    guard.root.position.set(px, 0, pz - 1.6); guard.root.rotation.y = Math.PI;
    interactables.push({ pos: new THREE.Vector3(px, 0, pz), r: 1.4, label: 'Steal the relic (raises wanted)',
      action: () => { if (relic.parent) { disposeObj(relic); stats.gold += 150; raiseWanted(100); toast('You grabbed the relic. The guard is calling it in.'); reactBystanders(new THREE.Vector3(px, 0, pz), true); } } });
  }
}

// =====================================================================
// REAL-WORLD CITY: Edinburgh, streamed in from pre-tiled OpenStreetMap data.
// Placed far from the procedural town (offset on X) so nothing hand-placed
// there moves. Only tiles near the player are ever built or collidable —
// the full city is 53k buildings / 19k roads, which is why this streams
// instead of loading everything at once (see assets/map/tools/tile-geojson.mjs).
// =====================================================================
const CITY_ENABLED = false; // disabled for now — was causing real slowdown; flip back on once that's addressed
const CITY_OFFSET = new THREE.Vector3(1500, 0, 0);
const cityTiles = new Map(); // "tx_tz" -> { group, colliders: [...] }
let cityManifest = null;
let cityStreamTimer = 0;
const CITY_LOAD_RADIUS = 2;   // tiles within this ring of the player's tile get loaded
const CITY_UNLOAD_RADIUS = 4; // tiles further than this get unloaded (hysteresis avoids load/unload thrashing at the boundary)

if (CITY_ENABLED) fetch('./assets/map/tiles/manifest.json').then(r => r.json()).then(m => {
  cityManifest = m;
  console.log(`Edinburgh manifest loaded: ${m.tiles.length} tiles, ${m.tileSize}m each`);
}).catch(e => console.warn('City manifest failed to load:', e.message));

// civicBuildings itself is declared up near addBuilding() so generic buildings can
// register into it too (see there for why).
// Hand-placed hospital — guaranteed to exist even with the OSM city (which also
// has real hospitals) disabled. Ambulances stage from here and return here.
let HOSPITAL_POS = null, HOSPITAL_TOP = 24;
const accessPoints = [];   // places that must be joined to the road network (a compound's gate): access-roads.js links them
(function buildHospital() {
  // St Mary General: the country's main hospital. A 16-storey main tower, an 8-storey west wing (surgery and wards)
  // joined to it by sky bridges, a 6-storey south block (maternity and children's), a multi-storey car park, and a
  // second helipad on the west wing. (It grew into the land the police headquarters left when it moved out of town.)
  const x = -200, z = -195, w = 36, d = 26, floors = 16, h = floors * 3;
  const f = facades[2]; // clinical off-white facade
  addTower(x, CURB, z, w, h, d, f, true);
  // Red cross, lit up, high on the tower face so it reads from a distance.
  box(4.8, 1, 0.2, x, h * 0.86, z - d / 2 - 0.12, 0xe84118, false);
  box(1, 4.8, 0.2, x, h * 0.86, z - d / 2 - 0.12, 0xe84118, false);
  signboard('ST MARY GENERAL HOSPITAL', x, h - 3, z - d / 2 - 0.15, 26, '#1f5fa8');
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  civicBuildings.push({ type: 'hospital', name: 'St. Mary General Hospital', x, z, minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, storeys: floors });
  HOSPITAL_POS = new THREE.Vector3(x, 0, z - d / 2 - 6);
  HOSPITAL_TOP = h;
  // the west wing, joined to the tower by two sky bridges
  { const wx = -256, wz = -197, ww = 64, wd = 34, wh = 24; addTower(wx, CURB, wz, ww, wh, wd, f, true);
    colliders.push({ minX: wx - ww / 2, maxX: wx + ww / 2, minZ: wz - wd / 2, maxZ: wz + wd / 2 });
    civicBuildings.push({ type: 'hospital', name: 'St. Mary — West Wing (surgery and wards)', x: wx, z: wz, minX: wx - ww / 2, maxX: wx + ww / 2, minZ: wz - wd / 2, maxZ: wz + wd / 2, storeys: 8 });
    signboard('WEST WING · SURGERY · WARDS', wx, wh + 1.2, wz - wd / 2 - 0.1, 18, '#1f5fa8');
    for (const y of [10, 19]) box(x - w / 2 - (wx + ww / 2) + 0.4, 3, 6, (x - w / 2 + wx + ww / 2) / 2, y, z, 0xcfd8dc, false);   // sky bridges
    // the second helipad, on the west wing's roof
    const padTex = makeTex(128, 128, g => { g.fillStyle = '#2b2f36'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.stroke(); g.fillStyle = '#e84118'; g.fillRect(40, 54, 48, 20); g.fillRect(54, 40, 20, 48); });
    const pad = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshStandardMaterial({ map: padTex })); pad.rotation.x = -Math.PI / 2; pad.position.set(wx - 12, wh + 0.12, wz); scene.add(pad); }
  // the south block
  { const sx = -238, sz = -148, sw = 100, sd = 32, sh = 18; addTower(sx, CURB, sz, sw, sh, sd, facades[2], true);
    colliders.push({ minX: sx - sw / 2, maxX: sx + sw / 2, minZ: sz - sd / 2, maxZ: sz + sd / 2 });
    civicBuildings.push({ type: 'hospital', name: "St. Mary — South Block (maternity and children's)", x: sx, z: sz, minX: sx - sw / 2, maxX: sx + sw / 2, minZ: sz - sd / 2, maxZ: sz + sd / 2, storeys: 6 });
    signboard("MATERNITY · CHILDREN'S HOSPITAL", sx, sh + 1.2, sz + sd / 2 + 0.1, 22, '#1f5fa8'); }
  // the multi-storey car park: four decks on columns, open sides
  { const px = -318, pz = -197, pw = 34, pd = 56;
    for (let k = 0; k < 4; k++) box(pw, 0.4, pd, px, 0.2 + k * 3.2, pz, 0x9a9ea3, false);
    box(pw, 0.4, pd, px, 12.9, pz, 0x9a9ea3, false);
    for (const cx2 of [px - pw / 2 + 1, px, px + pw / 2 - 1]) for (let zz = pz - pd / 2 + 2; zz <= pz + pd / 2 - 2; zz += 9) box(0.6, 12.8, 0.6, cx2, 6.4, zz, 0x7b7f84);
    for (const s of [-1, 1]) box(pw, 1, 0.25, px, 13.6, pz + s * pd / 2, 0x7b7f84, false);
    signboard('HOSPITAL CAR PARK', px, 14.6, pz - pd / 2 - 0.1, 12, '#1f5fa8');
    // Its way in is the entrance on the east side, where the driveway arrives: a height bar with a
    // sign and a raised barrier arm. It used to have no door at all (noDoor), so "Enter" was offered
    // at every side and even standing on the ground deck inside; a point door ties it to the entrance.
    const ex = px + pw / 2, ez = -198;   // ez: the middle of its driveway (access-roads.js, z -201.5 to -194.5)
    { const t = makeTex(512, 96, g => { g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#fff'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P  ENTRANCE · 2.1 m', 256, 50, 490); });
      const s = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.94), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }));
      s.position.set(ex + 0.35, 2.6, ez); s.rotation.y = Math.PI / 2; scene.add(s); }
    box(0.25, 0.25, 7.4, ex + 0.3, 2.05, ez, 0xf2c200, false);   // the height bar the sign hangs on
    box(0.35, 1.1, 0.35, ex + 0.6, 0.55, ez - 4.1, 0xd0d4d8);    // barrier post, just off the lane
    { const arm = box(0.12, 3.2, 0.12, ex + 0.6, 2.6, ez - 4.1, 0xe53935, false); arm.rotation.x = -0.35; }   // arm raised
    civicBuildings.push({ type: 'parking', name: 'St. Mary Hospital car park', x: px, z: pz, minX: px - pw / 2, maxX: px + pw / 2, minZ: pz - pd / 2, maxZ: pz + pd / 2, noDoor: true, door: { x: ex, z: ez } });
    accessPoints.push({ x: px + pw / 2 + 0.5, z: pz, dir: [1, 0], name: 'Hospital car park entrance' }); }
})();
// Hand-placed fire station, next door to the hospital — firefighters standing by.
const firefighters = [];
(function buildFireStation() {
  const x = -160, z = -200, w = 18, d = 14, h = 8;
  box(w, h, d, x, h / 2, z, 0xc0392b);
  box(w + 0.6, 0.6, d + 0.6, x, h + 0.3, z, 0x8e2a20);
  box(4.5, 5, 0.2, x, 2.5, z - d / 2 - 0.05, 0x2a2a2a, false); // bay door
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  civicBuildings.push({ type: 'fire_station', name: 'Ashford Fire Station', x, z, minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const truck = makeVehicle('car', 0xc0392b);
  truck.group.position.set(x, 0, z - d / 2 - 6); truck.group.rotation.y = Math.PI; truck.ai = { from: nearestNode(truck.group.position), to: [0, 0], prev: null, s: 0, cruise: 10, parked: true, stopTimer: 0, stopped: false, chasing: false, blockedT: 0, ignoreT: 0, ramCd: 0 };
  for (const [fx, fz] of [[-2, -8], [2, -8]]) {
    const ff = makeHumanoid({ outfit: 0xcc3b2c, hair: 0x2a1c12, pants: 0x2a2a2a });
    ff.root.position.set(x + fx, 0, z + fz); ff.root.rotation.y = Math.PI;
    firefighters.push({ h: ff, home: new THREE.Vector3(x + fx, 0, z + fz), state: 'idle', fire: null, waitT: 0 });
  }
})();
// Chain-link perimeter fence: posts + rails + a faint mesh "fabric" plane along
// each edge, plus two short angled barbed-wire strands on every post. `gate`
// (optional) leaves a gap in one edge for a vehicle/pedestrian entrance.
const fenceWireMat = new THREE.MeshStandardMaterial({ color: 0x8a949e, transparent: true, opacity: 0.3, side: THREE.DoubleSide, roughness: 0.6 });
function fenceRect(x0,x1,z0,z1,{postSpacing=4,h=2.6,gate=null}={}){
 for(const [side,x1a,z1a,x2a,z2a]of [['z0',x0,z0,x1,z0],['z1',x0,z1,x1,z1],['x0',x0,z0,x0,z1],['x1',x1,z0,x1,z1]])for(const span of fenceSegments(x1a,z1a,x2a,z2a,gate?.side===side?[gate.from,gate.to]:null))wireSpan(span.x1,span.z1,span.x2,span.z2,h,postSpacing);
}
// One straight run of chain-link fence (posts, three rails, the mesh, barbed wire on the posts). Its collider
// remembers its parts: a vehicle that drives into it at speed knocks a 6 m stretch down (breakWireFence) and goes
// through undamaged; the rest stays standing.
function wireSpan(x1,z1,x2,z2,h,postSpacing){
 const len=Math.hypot(x2-x1,z2-z1);if(len<0.3)return null;const alongX=Math.abs(x2-x1)>.1,mx=(x1+x2)/2,mz=(z1+z2)/2,parts=[];
 for(let d=0;d<=len+1e-6;d+=len/Math.max(1,Math.ceil(len/postSpacing)))parts.push(box(.12,h,.12,x1+(x2-x1)*d/len,h/2,z1+(z2-z1)*d/len,0x454c50,false));
 for(const y of [.5,1.4,2.3])if(y<h)parts.push(box(alongX?len:.04,.04,alongX?.04:len,mx,y,mz,0x596468,false));
 const fabric=mesh(new THREE.PlaneGeometry(len,h),fenceWireMat);fabric.position.set(mx,h/2,mz);if(!alongX)fabric.rotation.y=Math.PI/2;fabric.castShadow=false;parts.push(fabric);
 const collider={minX:Math.min(x1,x2)-.12,maxX:Math.max(x1,x2)+.12,minZ:Math.min(z1,z2)-.12,maxZ:Math.max(z1,z2)+.12,wire:{x1,z1,x2,z2,h,postSpacing,parts}};colliders.push(collider);
 const pb={minX:collider.minX,maxX:collider.maxX,minZ:collider.minZ,maxZ:collider.maxZ,bottom:0,top:h};planeBlocks.push(pb);collider.wire.pb=pb;
 return collider;
}
function breakWireFence(c,x,z){
 const w=c.wire,len=Math.hypot(w.x2-w.x1,w.z2-w.z1),t=clamp(((x-w.x1)*(w.x2-w.x1)+(z-w.z1)*(w.z2-w.z1))/(len*len),0,1)*len,a=Math.max(0,t-3),b=Math.min(len,t+3);
 const at2=d=>[w.x1+(w.x2-w.x1)*d/len,w.z1+(w.z2-w.z1)*d/len];
 for(const m of w.parts)m.removeFromParent();
 const i=colliders.indexOf(c);if(i>=0)colliders.splice(i,1);const j=planeBlocks.indexOf(w.pb);if(j>=0)planeBlocks.splice(j,1);
 if(a>0.5){const [ex,ez]=at2(a);wireSpan(w.x1,w.z1,ex,ez,w.h,w.postSpacing);}
 if(b<len-0.5){const [sx,sz]=at2(b);wireSpan(sx,sz,w.x2,w.z2,w.h,w.postSpacing);}
 // the knocked-down stretch, flat on the ground, and a bent post
 const [cx,cz]=at2((a+b)/2),flat=mesh(new THREE.PlaneGeometry(b-a,w.h),fenceWireMat);flat.rotation.set(-Math.PI/2,0,Math.abs(w.x2-w.x1)>.1?0:Math.PI/2);flat.position.set(cx,.06,cz);flat.castShadow=false;
 const post=box(.12,w.h,.12,cx,.4,cz,0x454c50,false);post.rotation.z=1.25;
 burst(new THREE.Vector3(x,1,z),14,[0x8a949e,0x596468],5,.06,.4,8,1);
}

function buildWatchtower(x, z) {
  const legH = 7, topY = legH, platW = 3.2;
  for (const [ox, oz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) box(0.25, legH, 0.25, x + ox, legH / 2, z + oz, 0x4a4a4a, false);
  box(platW, 0.3, platW, x, topY + 0.15, z, 0x55595e);
  for (const [ox, oz] of [[-platW / 2, 0], [platW / 2, 0], [0, -platW / 2], [0, platW / 2]]) box(0.1, 1.1, 0.1, x + ox, topY + 0.85, z + oz, 0x333333, false);
  box(platW + 0.3, 1.6, platW + 0.3, x, topY + 1.9, z, 0x3a3f45, false);
  box(platW - 0.3, 0.12, platW - 0.3, x, topY + 2.75, z, 0x2a2e33, false);
  colliders.push({ minX: x - 1.5, maxX: x + 1.5, minZ: z - 1.5, maxZ: z + 1.5 });
}
// Downtown police posts, right in the city near home/park — now proper 2-storey
// stations with a small fenced-in compound each, like a scaled-down version of
// the main Headquarters below.
function buildDowntownPolice(x, z, name) {
  const w = 18, d = 16, floors = 2, h = floors * 3;
  addTower(x, CURB, z, w, h, d, facades[3], true);
  box(1.6, 0.35, 0.12, x, h - 1.5, z - d / 2 - 0.1, 0x3867d6, false);
  civicBuildings.push({ type: 'police', name, x, z, minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  fenceRect(x - w / 2 - 6, x + w / 2 + 6, z - d / 2 - 6, z + d / 2 + 10, { h: 2.4, gate: { side: 'z1', from: x - 3, to: x + 3 } });
  const v = makeVehicle('police', 0xf5f6fa);
  v.group.position.set(x + w / 2 + 6, 0, z); v.group.rotation.y = -Math.PI / 2;
  v.ai = { from: nearestNode(v.group.position), to: [0, 0], prev: null, s: 0, cruise: 12, parked: true, stopTimer: 0, stopped: false, chasing: false, blockedT: 0, ignoreT: 0, ramCd: 0 };
}
buildDowntownPolice(100, 20, 'Ashford Downtown Police Post — Central');
buildDowntownPolice(-140, 60, 'Ashford Downtown Police Post — West');
buildDowntownPolice(100, -140, 'Ashford Downtown Police Post — South');

// =====================================================================
// POLICE HEADQUARTERS AND STATE PRISON: out of the city, on open land in the far west (x -990..-770,
// z 485..675), where a scan of the map found nothing built. (It used to stand in town next to the hospital.)
// The compound: a 6 m concrete outer wall with razor wire and eight tall watchtowers with sweeping
// searchlights; a sterile strip and an inner double fence; a two-gate sally port with a guardhouse and
// barriers on the south side; the 6-storey HQ, its canteen and the prison intake building inside the gate;
// four cell blocks; a fenced exercise yard; floodlight masts and CCTV. Guards patrol the strip, prisoners
// in orange walk the yard.
// =====================================================================
const hqPeople = [];
const PRISON = { x: -880, z: 580, hx: 110, z0: -95, z1: 95 };   // the outer wall: x ±110, z -95..95 round the centre
(function buildPoliceHQ() {
  const hx = PRISON.x, hz = PRISON.z;
  const W0 = hx - PRISON.hx, W1 = hx + PRISON.hx, WZ0 = hz + PRISON.z0, WZ1 = hz + PRISON.z1;   // outer wall
  const F0 = W0 + 7, F1 = W1 - 7, FZ0 = WZ0 + 7, FZ1 = WZ1 - 7;                                    // inner fence
  const concrete = 0xb4b1a8, darkConcrete = 0x8c8a84;
  // the ground inside: tarmac apron by the gate, gravel strip between wall and fence
  box(W1 - W0, 0.06, WZ1 - WZ0, hx, 0.03, hz, 0x7d7a72, false);
  box(54, 0.07, 48, hx + 1, 0.035, FZ1 - 24, 0x3c3f44, false);   // the apron inside the gate, between the HQ and the intake building (a road surface)
  box(14, 0.07, 14, hx, 0.035, WZ1, 0x3c3f44, false);           // through the sally port
  // ---- the outer wall, with razor wire on top and a gap for the gate ----
  const GATE = 7;
  const wallSeg = (x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0), alongX = Math.abs(x1 - x0) > 0.1; box(alongX ? len : 0.8, 6, alongX ? 0.8 : len, (x0 + x1) / 2, 3, (z0 + z1) / 2, concrete); box(alongX ? len : 1.1, 0.35, alongX ? 1.1 : len, (x0 + x1) / 2, 6.15, (z0 + z1) / 2, darkConcrete, false); planeBlocks.push({ minX: Math.min(x0, x1) - 0.4, maxX: Math.max(x0, x1) + 0.4, minZ: Math.min(z0, z1) - 0.4, maxZ: Math.max(z0, z1) + 0.4, bottom: 0, top: 7 }); };
  wallSeg(W0, WZ0, W1, WZ0); wallSeg(W0, WZ0, W0, WZ1); wallSeg(W1, WZ0, W1, WZ1); wallSeg(W0, WZ1, hx - GATE, WZ1); wallSeg(hx + GATE, WZ1, W1, WZ1);
  { // razor wire coils along the top of the wall
    const coil = new THREE.TorusGeometry(0.45, 0.03, 4, 10), runs = [[W0, WZ0, W1, WZ0], [W0, WZ0, W0, WZ1], [W1, WZ0, W1, WZ1], [W0, WZ1, hx - GATE, WZ1], [hx + GATE, WZ1, W1, WZ1]];
    let n = 0; for (const [x0, z0, x1, z1] of runs) n += Math.floor(Math.hypot(x1 - x0, z1 - z0) / 0.6);
    const im = new THREE.InstancedMesh(coil, new THREE.MeshStandardMaterial({ color: 0xb8c0c6, metalness: 0.7, roughness: 0.4 }), n), o = new THREE.Object3D(); let i = 0;
    for (const [x0, z0, x1, z1] of runs) { const len = Math.hypot(x1 - x0, z1 - z0), k = Math.floor(len / 0.6); for (let j = 0; j < k; j++) { o.position.set(x0 + (x1 - x0) * j / k, 6.75, z0 + (z1 - z0) * j / k); o.rotation.set(0, Math.atan2(x1 - x0, z1 - z0), 0); o.updateMatrix(); im.setMatrixAt(i++, o.matrix); } }
    scene.add(im);
  }
  // ---- the inner double fence (4.2 m, 2 m apart) round everything but the front apron's gate ----
  fenceRect(F0, F1, FZ0, FZ1, { h: 4.2, postSpacing: 4, gate: { side: 'z1', from: hx - 5, to: hx + 5 } });
  fenceRect(F0 + 2, F1 - 2, FZ0 + 2, FZ1 - 50, { h: 4.2, postSpacing: 4, gate: { side: 'z1', from: hx - 4, to: hx + 4 } });   // the second fence keeps the prison apart from the HQ in front
  // ---- the sally port: two gates, a guardhouse, barriers ----
  for (const s of [-1, 1]) { box(1.6, 7.5, 1.6, hx + s * (GATE + 0.8), 3.75, WZ1, darkConcrete); box(0.4, 1.2, 9, hx + s * 4.6, 0.6, WZ1 + 9, 0xd9d9d9); }
  box(2 * GATE + 3.2, 1.4, 1.6, hx, 7.9, WZ1, darkConcrete, false);
  signboard('ASHFORD POLICE HEADQUARTERS · ANTHOS STATE PRISON', hx, 9.4, WZ1 + 0.9, 30, '#162a4d');
  { const gh = { x: hx + GATE + 6, z: WZ1 + 6 }; box(6, 3.2, 5, gh.x, 1.6, gh.z, 0xd8d4c8); box(6.6, 0.3, 5.6, gh.x, 3.35, gh.z, 0x5a5a5a, false); box(4, 1, 0.08, gh.x, 1.9, gh.z - 2.54, 0x9fd3ff, false); }
  for (const s of [-1, 1]) { const arm = box(6, 0.18, 0.18, hx + s * 3, 1.1, WZ1 + 12, 0xe84118, false); arm.material = arm.material.clone(); box(0.4, 1.2, 0.4, hx + s * 6.2, 0.6, WZ1 + 12, 0x333333, false); }
  // ---- watchtowers: eight tall ones on the wall, each with a searchlight that sweeps the strip ----
  const beams = [];
  const tower = (x, z) => {
    const legH = 12; for (const [ox, oz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) box(0.35, legH, 0.35, x + ox, legH / 2, z + oz, 0x4a4a4a, false);
    box(4.2, 0.35, 4.2, x, legH + 0.17, z, 0x55595e); box(4.6, 2, 4.6, x, legH + 1.4, z, 0x3a3f45, false); box(3.6, 0.9, 0.06, x, legH + 1.7, z - 2.31, 0x9fd3ff, false); box(5, 0.3, 5, x, legH + 2.55, z, 0x2a2e33, false);
    colliders.push({ minX: x - 2, maxX: x + 2, minZ: z - 2, maxZ: z + 2 });
    const pivot = new THREE.Group(); pivot.position.set(x, legH + 2.2, z); scene.add(pivot);
    const lamp = mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.7, 10), 0xfff4c8, pivot); lamp.material = new THREE.MeshBasicMaterial({ color: 0xfff4c8 }); lamp.rotation.x = Math.PI / 2;
    const beam = new THREE.Mesh(new THREE.ConeGeometry(4.5, 40, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff6d0, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide }));
    beam.rotation.x = -(Math.PI / 2 - 0.42); beam.position.set(0, -8.2, 18.4); pivot.add(beam);   // apex at the lamp, the beam falling inwards onto the strip
    beams.push({ pivot, phase: Math.random() * 6, aim: Math.atan2(hx - x, hz - z) });
  };
  for (const [x, z] of [[W0, WZ0], [W1, WZ0], [W0, WZ1], [W1, WZ1], [hx, WZ0], [W0, hz], [W1, hz], [hx - 60, WZ0]]) tower(x, z);
  // floodlight masts and CCTV
  for (const [x, z] of [[hx - 70, hz - 40], [hx + 70, hz - 40], [hx - 70, hz + 20], [hx + 70, hz + 20], [hx, hz - 70], [hx, hz + 40]]) {
    box(0.4, 16, 0.4, x, 8, z, 0x6b6f73); box(3.2, 0.8, 0.8, x, 16.2, z, 0x2a2e33, false); const l = box(2.8, 0.5, 0.2, x, 16, z + 0.45, 0xffffff, false); l.material = new THREE.MeshBasicMaterial({ color: 0xfff8e0 }); }
  for (const [x, z] of [[F0 + 1, FZ0 + 1], [F1 - 1, FZ0 + 1], [F0 + 1, FZ1 - 1], [F1 - 1, FZ1 - 1], [hx - 8, FZ1 - 52], [hx + 8, FZ1 - 52]]) { box(0.15, 5, 0.15, x, 2.5, z, 0x555a5e, false); box(0.6, 0.35, 0.35, x, 5.1, z + 0.3, 0x222222, false); }
  // ---- the HQ: 6 storeys, inside the gate on the west of the apron ----
  const mw = 40, md = 20, floors = 6, mh = floors * 3, mx = hx - 48, mz = FZ1 - 30;
  addTower(mx, CURB, mz, mw, mh, md, facades[3], true);
  box(2, 0.6, 0.15, mx, mh - 2, mz + md / 2 + 0.1, 0x3867d6, false);
  signboard('ASHFORD POLICE HEADQUARTERS', mx, mh + 1.4, mz + md / 2 + 0.1, 26, '#162a4d');
  civicBuildings.push({ type: 'police', name: 'Ashford Police Headquarters', x: mx, z: mz, minX: mx - mw / 2, maxX: mx + mw / 2, minZ: mz - md / 2, maxZ: mz + md / 2 });
  // the canteen, on the HQ's west side
  const cw = 12, cd = 10, ch = 4, cx = mx - mw / 2 - cw / 2 - 1, cz = mz;
  box(cw, ch, cd, cx, ch / 2, cz, 0xd7c9a8); box(cw + 0.4, 0.4, cd + 0.4, cx, ch + 0.2, cz, 0x9a8a68);
  colliders.push({ minX: cx - cw / 2, maxX: cx + cw / 2, minZ: cz - cd / 2, maxZ: cz + cd / 2 });
  signboard('CANTEEN', cx, ch + 0.9, cz + cd / 2 + 0.1, 8, '#4a3b1d');
  civicBuildings.push({ type: 'police', name: 'Police HQ Canteen', x: cx, z: cz, minX: cx - cw / 2, maxX: cx + cw / 2, minZ: cz - cd / 2, maxZ: cz + cd / 2 });
  for (const bx of [-3, 3]) addBench(cx + bx, cz + cd / 2 + 3, Math.PI);
  // the prison intake building, east of the apron; a receptionist at the desk
  const rw = 30, rd = 14, rh = 7, rx = hx + 45, rz = FZ1 - 30;
  box(rw, rh, rd, rx, rh / 2, rz, 0xb9c0c8); box(rw + 0.4, 0.4, rd + 0.4, rx, rh + 0.2, rz, 0x7c838c);
  colliders.push({ minX: rx - rw / 2, maxX: rx + rw / 2, minZ: rz - rd / 2, maxZ: rz + rd / 2 });
  signboard('PRISON INTAKE · VISITORS', rx, rh + 0.9, rz + rd / 2 + 0.1, 16, '#162a4d');
  civicBuildings.push({ type: 'police', name: 'Anthos State Prison — Intake and Visitors', x: rx, z: rz, minX: rx - rw / 2, maxX: rx + rw / 2, minZ: rz - rd / 2, maxZ: rz + rd / 2 });
  box(1.4, 0.8, 0.5, rx, 0.4, rz + rd / 2 + 1.2, 0x5a4530, false);
  const receptionist = makeHumanoid({ outfit: 0x2a3a4a, hair: 0x3a2a1a, pants: 0x1c242c });
  receptionist.root.position.set(rx, 0, rz + rd / 2 + 1.8);
  // ---- four cell blocks behind the second fence: long, windows barred, 3 storeys ----
  const cellTex = makeTex(256, 128, g => { g.fillStyle = '#a9a69d'; g.fillRect(0, 0, 256, 128); for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { g.fillStyle = '#2b2d30'; g.fillRect(8 + c * 31, 14 + r * 40, 14, 20); g.fillStyle = '#8a8a8a'; for (let b = 0; b < 4; b++) g.fillRect(10 + c * 31 + b * 3.5, 14 + r * 40, 1.2, 20); } });
  cellTex.wrapS = THREE.RepeatWrapping; cellTex.repeat.set(5, 1);
  const cellMat = new THREE.MeshStandardMaterial({ map: cellTex, roughness: 0.9 });
  const blocks = [['A', hx - 52, hz - 60], ['B', hx + 52, hz - 60], ['C', hx - 52, hz - 25], ['D', hx + 52, hz - 25]];
  for (const [n, bx, bz] of blocks) {
    const bw = 76, bd = 16, bh = 11; const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), [cellMat, cellMat, new THREE.MeshStandardMaterial({ color: 0x8c8a84 }), cellMat, cellMat, cellMat]); m.position.set(bx, bh / 2, bz); m.castShadow = m.receiveShadow = true; scene.add(m); camBlockers.push(m);
    colliders.push({ minX: bx - bw / 2, maxX: bx + bw / 2, minZ: bz - bd / 2, maxZ: bz + bd / 2 });
    signboard('CELL BLOCK ' + n, bx, bh + 1, bz + bd / 2 + 0.1, 10, '#3a3a3a');
    civicBuildings.push({ type: 'police', name: 'Anthos State Prison — Cell Block ' + n, x: bx, z: bz, minX: bx - bw / 2, maxX: bx + bw / 2, minZ: bz - bd / 2, maxZ: bz + bd / 2 });
  }
  // ---- the exercise yard (its own fence), between the cell blocks and the HQ ----
  const yardCX = hx, yardCZ = hz + 10, YW = 70, YD = 22;
  box(YW, 0.08, YD, yardCX, 0.05, yardCZ, 0x6b6e73, false);
  fenceRect(yardCX - YW / 2, yardCX + YW / 2, yardCZ - YD / 2, yardCZ + YD / 2, { h: 4, gate: { side: 'z0', from: yardCX - 2, to: yardCX + 2 } });
  for (const s of [-1, 1]) { box(0.18, 3.2, 0.18, yardCX + s * 20, 1.6, yardCZ, 0x3a3a3a, false); box(0.9, 0.08, 1.4, yardCX + s * 20, 3.1, yardCZ, 0xe8e8e8, false); const hoop = mesh(new THREE.TorusGeometry(0.4, 0.04, 8, 16), 0xff6b35); hoop.position.set(yardCX + s * 19.6, 2.75, yardCZ); hoop.rotation.x = Math.PI / 2; }
  for (const bx of [-28, -8, 8, 28]) addBench(yardCX + bx, yardCZ + YD / 2 - 2, Math.PI);
  // ---- police cars parked on the apron ----
  for (let i = 0; i < 6; i++) { const v = makeVehicle('police', 0xf5f6fa); v.group.position.set(hx - 22 + i * 7, 0, FZ1 - 8); v.group.rotation.y = Math.PI; v.ai = null; }
  // ---- guards walking the strip, and in the yard; prisoners in the yard ----
  const patrolLoop = [[F0 - 3.5, FZ0 - 3.5], [F1 + 3.5, FZ0 - 3.5], [F1 + 3.5, FZ1 + 3.5], [F0 - 3.5, FZ1 + 3.5]];   // the strip between the wall and the fence
  for (let i = 0; i < 8; i++) { const h = makeHumanoid({ outfit: 0x2a3a4a, hair: pick([0x1a1a1a, 0x3a2a1a, 0x222]), pants: 0x1c242c }); const wp = i % 4; h.root.position.set(patrolLoop[wp][0], 0, patrolLoop[wp][1]); hqPeople.push({ h, kind: 'guard', wp, speed: 2.1 + Math.random() * 0.4 }); }
  for (let i = 0; i < 16; i++) { const h = makeHumanoid({ outfit: 0xff7a1a, hair: pick([0x1a1a1a, 0x5a4a3a, 0x2a2a2a]), pants: 0xff7a1a, shoes: 0x2a2a2a }); h.root.position.set(yardCX + (Math.random() - 0.5) * (YW - 6), 0, yardCZ + (Math.random() - 0.5) * (YD - 4)); hqPeople.push({ h, kind: 'prisoner', target: null, speed: 1.1 + Math.random() * 0.5, waitT: Math.random() * 3, bounds: { x0: yardCX - YW / 2 + 2, x1: yardCX + YW / 2 - 2, z0: yardCZ - YD / 2 + 2, z1: yardCZ + YD / 2 - 2 } }); }
  for (let i = 0; i < 4; i++) { const h = makeHumanoid({ outfit: 0x2a3a4a, hair: pick([0x1a1a1a, 0x3a2a1a]), pants: 0x1c242c }); h.root.position.set(yardCX + (Math.random() - 0.5) * 20, 0, yardCZ + YD / 2 + 3); hqPeople.push({ h, kind: 'yardGuard', target: null, speed: 1.4, waitT: Math.random() * 3, bounds: { x0: yardCX - YW / 2, x1: yardCX + YW / 2, z0: yardCZ + YD / 2 + 1.5, z1: yardCZ + YD / 2 + 5 } }); }
  accessPoints.push({ x: hx, z: WZ1 + 7, dir: [0, 1], name: 'Police HQ and State Prison gate' });   // (where the sally port's apron ends)
  let t = 0;
  addTask({ dur: 1e9, update(dt) {
    t += dt;
    const near = Math.hypot(player.position.x - hx, player.position.z - hz) < 450;
    for (const b of beams) b.pivot.rotation.y = b.aim + Math.sin(t * 0.35 + b.phase) * 0.9;
    if (!near) return;   // nobody out here moves unless you're close
    for (const p of hqPeople) {
      const pos = p.h.root.position;
      if (p.kind === 'guard') {
        const tg = patrolLoop[p.wp];
        const dir = new THREE.Vector3(tg[0] - pos.x, 0, tg[1] - pos.z), dist = dir.length();
        if (dist < 1.2) { p.wp = (p.wp + 1) % patrolLoop.length; }
        else { dir.normalize(); pos.addScaledVector(dir, p.speed * dt); p.h.root.rotation.y = Math.atan2(dir.x, dir.z); animateHumanoid(p.h, null, true, false, true, dt); }
      } else {
        if (!p.target || pos.distanceTo(p.target) < 0.6) {
          if (p.waitT > 0) { p.waitT -= dt; animateHumanoid(p.h, null, false, false, true, dt); pos.y = groundY(pos.x, pos.z); continue; }
          p.target = new THREE.Vector3(p.bounds.x0 + Math.random() * (p.bounds.x1 - p.bounds.x0), 0, p.bounds.z0 + Math.random() * (p.bounds.z1 - p.bounds.z0));
          p.waitT = 1 + Math.random() * 3;
        }
        const dir = new THREE.Vector3(p.target.x - pos.x, 0, p.target.z - pos.z).normalize();
        pos.addScaledVector(dir, p.speed * dt); p.h.root.rotation.y = Math.atan2(dir.x, dir.z); animateHumanoid(p.h, null, true, false, true, dt);
      }
      pos.y = groundY(pos.x, pos.z);
    }
  } });
})();

// Ashford School — the building + playground only; the student population is
// added later, once the pedestrian system (addPedPopulation) exists.
const SCHOOL = new THREE.Vector3(-60, 0, 60);
(function buildSchool() {
  const { x, z } = SCHOOL, w = 24, d = 18, h = 7;
  box(w, h, d, x, h / 2, z, 0xcf8c4a);
  box(w + 0.6, 0.6, d + 0.6, x, h + 0.3, z, 0x8a5c30);
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  civicBuildings.push({ type: 'school', name: 'Ashford School', x, z, minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  signboard('ASHFORD SCHOOL', x, h + 0.9, z - d / 2 - 0.1, 12, '#1d2e1f');
  // Playground out front.
  box(16, 0.1, 10, x, 0.05, z + d / 2 + 7, sandMat, false);
  for (const [px, pz] of [[-5, -2], [5, -2]]) {
    box(0.15, 2, 0.15, x + px, 1, z + d / 2 + 7 + pz, 0x8a8a8a, false);
    box(3, 0.15, 0.6, x + px, 2, z + d / 2 + 7 + pz, 0x8a8a8a, false);
  }
  addBench(x - 7, z + d / 2 + 2, Math.PI);
  addBench(x + 7, z + d / 2 + 2, Math.PI);
})();

const OSM_DOOR_GEO = new THREE.BoxGeometry(1.4, 2.3, 0.1), OSM_DOOR_MAT = new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.7 });
const OSM_FRAME_GEO = new THREE.BoxGeometry(1.7, 0.16, 0.18), OSM_FRAME_MAT = new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.8 });
function loadCityTile(tx, tz) {
  const key = `${tx}_${tz}`;
  if (cityTiles.has(key)) return;
  cityTiles.set(key, 'loading'); // placeholder so a slow fetch doesn't get requested twice
  fetch(`./assets/map/tiles/${key}.json`).then(r => r.ok ? r.json() : null).then(geojson => {
    if (!geojson) { cityTiles.delete(key); return; }
    const { group, buildingColliders, civicBuildings: tileCivic } = buildCityFromGeoJSON(geojson, cityManifest.origin);
    group.position.copy(CITY_OFFSET);
    scene.add(group);
    const tileColliders = buildingColliders.map(c => ({ minX: c.minX + CITY_OFFSET.x, maxX: c.maxX + CITY_OFFSET.x, minZ: c.minZ + CITY_OFFSET.z, maxZ: c.maxZ + CITY_OFFSET.z }));
    colliders.push(...tileColliders);
    const buildingMesh = group.getObjectByName('buildings');
    if (buildingMesh) camBlockers.push(buildingMesh);
    const civicEntries = tileCivic.map(c => ({
      ...c, mesh: buildingMesh, group, x: c.x + CITY_OFFSET.x, z: c.z + CITY_OFFSET.z,
      minX: c.minX + CITY_OFFSET.x, maxX: c.maxX + CITY_OFFSET.x, minZ: c.minZ + CITY_OFFSET.z, maxZ: c.maxZ + CITY_OFFSET.z,
    }));
    for (const c of civicEntries) applyBuildingExterior(c, buildingAppearances[c.id]);
    // Every map building gets a visible front door (one instanced mesh per tile, so
    // thousands of doors cost two draw calls).
    const doorable = tileCivic.filter(c => c.maxX - c.minX > 3 && c.maxZ - c.minZ > 3);
    if (doorable.length) {
      const doors = new THREE.InstancedMesh(OSM_DOOR_GEO, OSM_DOOR_MAT, doorable.length);
      const frames = new THREE.InstancedMesh(OSM_FRAME_GEO, OSM_FRAME_MAT, doorable.length);
      const m4 = new THREE.Matrix4();
      doorable.forEach((c, i) => {
        m4.makeTranslation(c.x, 1.15, c.maxZ + 0.07); doors.setMatrixAt(i, m4);
        m4.makeTranslation(c.x, 2.38, c.maxZ + 0.1); frames.setMatrixAt(i, m4);
      });
      group.add(doors, frames);
    }
    civicBuildings.push(...civicEntries);
    cityTiles.set(key, { group, colliders: tileColliders, buildingMesh, civicEntries });
  }).catch(() => cityTiles.delete(key));
}

function unloadCityTile(key) {
  const tile = cityTiles.get(key);
  if (!tile || tile === 'loading') { cityTiles.delete(key); return; }
  scene.remove(tile.group);
  for (const c of tile.colliders) { const i = colliders.indexOf(c); if (i >= 0) colliders.splice(i, 1); }
  if (tile.buildingMesh) { const i = camBlockers.indexOf(tile.buildingMesh); if (i >= 0) camBlockers.splice(i, 1); }
  for (const c of tile.civicEntries) { const i = civicBuildings.indexOf(c); if (i >= 0) civicBuildings.splice(i, 1); }
  tile.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  cityTiles.delete(key);
}

function updateCityStreaming(dt) {
  if (!CITY_ENABLED) return;
  // Both the dungeon arena (x=2000) and the civic-interior pocket (x=-5000) sit
  // close enough to the city's ~4.6km radius that city tiles would otherwise
  // start streaming in around them while the player is inside. Skip entirely
  // whenever the player isn't actually out in the open world.
  if (dungeon || inCivicInterior) return;
  cityStreamTimer += dt;
  if (cityStreamTimer < 1) return; // once a second is plenty — the player can't cross a 300m tile in under a second
  cityStreamTimer = 0;
  if (!cityManifest) return;
  const localX = player.position.x - CITY_OFFSET.x, localZ = player.position.z - CITY_OFFSET.z;
  // Player is nowhere near the city patch — don't even scan tiles.
  if (Math.abs(localX) > 6000 || Math.abs(localZ) > 6000) return;
  const ts = cityManifest.tileSize;
  const ptx = Math.floor(localX / ts), ptz = Math.floor(localZ / ts);
  for (let dx = -CITY_LOAD_RADIUS; dx <= CITY_LOAD_RADIUS; dx++)
    for (let dz = -CITY_LOAD_RADIUS; dz <= CITY_LOAD_RADIUS; dz++)
      loadCityTile(ptx + dx, ptz + dz);
  for (const key of [...cityTiles.keys()]) {
    const [tx, tz] = key.split('_').map(Number);
    if (Math.max(Math.abs(tx - ptx), Math.abs(tz - ptz)) > CITY_UNLOAD_RADIUS) unloadCityTile(key);
  }
}

const ships = [];
const SHIP_COLORS = [0x2d3436, 0xb71540, 0x0a3d62];
for (let i = 0; i < 3; i++) {
  const g = new THREE.Group();
  const big = i !== 1;   // two cargo ships and a ferry
  mesh(new THREE.BoxGeometry(big ? 9 : 7, 3, big ? 46 : 30), SHIP_COLORS[i], g).position.y = 1.2;
  mesh(new THREE.BoxGeometry(big ? 7 : 6, 4, 6), 0xf5f6fa, g).position.set(0, 4.5, big ? -17 : -6);
  mesh(new THREE.CylinderGeometry(0.7, 0.9, 3, 10), 0xc0392b, g).position.set(0, 7.5, big ? -18 : -7);
  if (big) for (let c = 0; c < 6; c++) mesh(new THREE.BoxGeometry(7, 2.4, 5), pick(AWNING_COLORS), g).position.set(0, 3.9 + (c % 2) * 2.4, -8 + Math.floor(c / 2) * 7);
  else mesh(new THREE.BoxGeometry(6, 2.5, 18), 0xf5f6fa, g).position.set(0, 3.9, 5);
  scene.add(g);
  g.position.set(-220,0,300+i*42);g.rotation.y=Math.PI/2;
  ships.push({g,length:big?46:30,z:300+i*42,x:-220,spd:5+i*1.5,home:new THREE.Vector2(-220,300+i*42),routeIndex:0});
}
let activeShipIndex=0,shipDockWait=20;
function navigableSea(x,z){if(Math.abs(x-BRIDGE_X)<BRIDGE_HALF_W&&z>=GAP0&&z<=GAP1)return true;return isSeaWater(x,z,-10);}
function updateShips(dt) {
  const t = performance.now() / 1000;
  shipDockWait=Math.max(0,shipDockWait-dt);
  for (const [i,s] of ships.entries()) {
    let heading=s.g.rotation.y;
    if(i===activeShipIndex&&shipDockWait===0){const route=[[-220,408],[180,408],[-220,408],[s.home.x,s.home.y]],target=route[s.routeIndex],dx=target[0]-s.x,dz=target[1]-s.z,d=Math.hypot(dx,dz);heading=Math.atan2(dx,dz);const step=Math.min(d,s.spd*dt),nx=s.x+dx/Math.max(d,.001)*step,nz=s.z+dz/Math.max(d,.001)*step;
      if(shipCanAdvance(s,nx,BRIDGE_X,GAP0,GAP1,bridgeLiftAngle)&&waterFootprint(nx,nz,heading,s.length,9,navigableSea)){s.x=nx;s.z=nz;}if(d<.1){s.routeIndex++;if(s.routeIndex===route.length){s.routeIndex=0;activeShipIndex=(activeShipIndex+1)%ships.length;shipDockWait=45;}}}
    s.g.position.set(s.x, Math.sin(t + s.z) * 0.15, s.z);
    s.g.rotation.set(Math.sin(t * 0.7 + s.x) * 0.01,heading,Math.sin(t * 0.8) * 0.02);
  }
}

// Speedboat (drivable)
function makeBoat() {
  const g = new THREE.Group();
  scene.add(g);
  mesh(new THREE.BoxGeometry(2.2, 0.8, 5), 0xf5f6fa, g).position.y = 0.3;
  const bow = mesh(new THREE.ConeGeometry(1.1, 1.8, 4), 0xf5f6fa, g);
  bow.rotation.set(Math.PI / 2, Math.PI / 4, 0);
  bow.scale.set(1, 1, 0.55);
  bow.position.set(0, 0.3, 3.3);
  mesh(new THREE.BoxGeometry(2.24, 0.15, 5.04), 0x0984e3, g).position.y = 0.55;
  mesh(new THREE.BoxGeometry(1.6, 0.5, 0.08), glassMat, g).position.set(0, 1.0, 0.6);
  mesh(new THREE.BoxGeometry(0.5, 0.7, 0.5), 0x2d3436, g).position.set(0, 0.5, -2.6);
  const v = { kind: 'boat', group: g, wheels: [], speed: 0, radius: 2, length: 5, maxSpeed: 26, ai: null, passengers: null };
  vehicles.push(v);
  return v;
}
const boat = makeBoat();
boat.group.position.set(PIER.x + 4, 0, 195);

// (Driftwood Island and its ferry were removed: the sea islands are gone)

// =====================================================================
// AIRFIELD + FLYABLE PLANES (west of the city)
// W/S throttle · A/D turn · Space climb · Shift dive
// =====================================================================
const AIRFIELD_X = -550;

const AIRCRAFT = [
  { name: 'Prop plane', color: 0xf5f6fa, accent: 0xe1b12c, maxSpeed: 45, takeoff: 22, turn: 0.9, jet: false, home: [AIRFIELD_X - 95, -48] },
  { name: 'Jet', color: 0x95a5a6, accent: 0x2c3e50, maxSpeed: 85, takeoff: 35, turn: 0.7, jet: true, home: [AIRFIELD_X - 95, -12] },
  { name: 'Airliner', color: 0xe8edf0, accent: 0x1a5fb4, maxSpeed: 95, takeoff: 40, turn: 0.6, jet: true, home: [AIRFIELD_X - 95, 24] },
  { name: 'Cargo plane', color: 0xb0a080, accent: 0x5a4a30, maxSpeed: 50, takeoff: 26, turn: 0.8, jet: false, home: [AIRFIELD_X - 95, -84] },
  { name: 'Fighter jet', color: 0x4a5560, accent: 0xb8302a, maxSpeed: 120, takeoff: 30, turn: 1.1, jet: true, home: [AIRFIELD_X - 95, 60] },
];
function makeAircraft(a) {
  const g = new THREE.Group();
  g.rotation.order = 'YXZ';   // yaw, then pitch, then roll
  scene.add(g);
  const s = a.jet ? 1.3 : 1;
  const bodyMat = new THREE.MeshStandardMaterial({ color: a.color, roughness: 0.4 });
  const accentMat = new THREE.MeshStandardMaterial({ color: a.accent, roughness: 0.4 });
  mesh(new THREE.CylinderGeometry(0.7 * s, 0.45 * s, 8 * s, 14), bodyMat, g).rotation.x = Math.PI / 2;
  g.children.at(-1).position.y = 1.3;
  const nose = mesh(new THREE.SphereGeometry(0.7 * s, 14, 10), bodyMat, g);
  nose.position.set(0, 1.3, 4 * s); nose.scale.z = 1.6;
  const cockpit = mesh(new THREE.SphereGeometry(0.5 * s, 12, 8), glassMat, g);
  cockpit.position.set(0, 1.75 + 0.1 * s, 1.8 * s); cockpit.scale.set(1, 0.8, 1.7);
  mesh(new THREE.BoxGeometry(a.jet ? 9 : 11, 0.18, a.jet ? 2.6 : 1.8), bodyMat, g).position.set(0, 1.2, a.jet ? -0.4 : 0.4);
  mesh(new THREE.BoxGeometry(3.6 * s, 0.15, 1), bodyMat, g).position.set(0, 1.4, -3.6 * s);
  mesh(new THREE.BoxGeometry(0.15, 1.6 * s, 1.2), accentMat, g).position.set(0, 2.1 + 0.2 * s, -3.6 * s);
  for (const [x, z] of [[0, 2.6 * s], [1.2, -0.2], [-1.2, -0.2]]) {
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6), 0x333333, g).position.set(x, 0.7, z);
    const wheel = new THREE.Mesh(tyreGeo, tyreMat);
    wheel.scale.setScalar(0.5); wheel.rotation.z = Math.PI / 2; wheel.position.set(x, 0.2, z);
    g.add(wheel);
  }
  let prop = null, exhaust = null;
  if (a.jet) {
    exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.6, 12), new THREE.MeshBasicMaterial({ color: 0xff8c3a, toneMapped: false }));
    exhaust.rotation.x = Math.PI / 2; exhaust.position.set(0, 1.3, -4 * s - 0.2);
    g.add(exhaust);
  } else {
    prop = mesh(new THREE.BoxGeometry(0.12, 2.2, 0.08), 0x2d3436, g);
    prop.position.set(0, 1.3, 4 * s + 1.15);
  }
  const yaw0 = 0;
  g.position.set(a.home[0], 0, a.home[1]);
  g.rotation.y = yaw0;
  const v = { kind: 'plane', name: a.name, group: g, wheels: [], speed: 0, radius: 3.5, wingSpan:20*s,length: 8 * s, maxSpeed: a.maxSpeed,
    takeoff: a.takeoff, turnRate: a.turn, ai: null, passengers: null, alt: 0, crashed: false, prop, exhaust,
    plane: { throttle: 0, pitch: 0, roll: 0, yaw: yaw0 }, home: { x: a.home[0], z: a.home[1], yaw: yaw0 } };
  vehicles.push(v);
  return v;
}
AIRCRAFT.forEach(makeAircraft);
// A flyable helicopter: Space climbs, Shift descends, W/S fly forward/back, A/D turn. It hovers.
function makeHelicopter({ name = 'Helicopter', color = 0x2f6f8f, x = 0, z = 0, yaw = 0 } = {}) {
  const g = new THREE.Group(); g.rotation.order = 'YXZ'; scene.add(g);
  const body = new THREE.MeshStandardMaterial({ color, metalness: 0.4, roughness: 0.35 }), dark = new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.6 });
  const hull = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 12), body); hull.scale.set(1, 0.85, 1.7); hull.position.y = 1.5; g.add(hull);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(1.0, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x1d3a5a, metalness: 0.6, roughness: 0.1, transparent: true, opacity: 0.8 })); glass.rotation.x = Math.PI / 2.4; glass.position.set(0, 1.75, 1.2); g.add(glass);
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 4.2), body); boom.position.set(0, 1.8, -3.4); g.add(boom);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, 0.7), body); fin.position.set(0, 2.3, -5.3); g.add(fin);
  const tail = new THREE.Group(); tail.position.set(0.12, 2.3, -5.3); g.add(tail); for (const r of [0, Math.PI / 2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.1, 0.12), dark); b.rotation.x = r; tail.add(b); }
  for (const s of [-1, 1]) { const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 8), dark); skid.rotation.x = Math.PI / 2; skid.position.set(s * 0.95, 0.15, 0.2); g.add(skid); for (const zz of [-0.6, 1.0]) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 0.06), dark); st.position.set(s * 0.8, 0.45, zz); g.add(st); } }
  const rotor = new THREE.Group(); rotor.position.y = 3.0; g.add(rotor);
  for (let i = 0; i < 4; i++) { const arm = new THREE.Group(); arm.rotation.y = i * Math.PI / 2; const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 5.2), dark); blade.position.z = 2.6; arm.add(blade); rotor.add(arm); }
  g.position.set(x, groundY(x, z, 0), z); g.rotation.y = yaw;
  const v = { kind: 'plane', heli: true, name, color, group: g, wheels: [], speed: 0, radius: 3, wingSpan: 6, length: 7, maxSpeed: 40, takeoff: 0, turnRate: 1.3, ai: null, passengers: null,
    alt: g.position.y, crashed: false, prop: null, exhaust: null, rotor, tail, plane: { throttle: 0, pitch: 0, roll: 0, yaw }, home: { x, z, yaw } };
  vehicles.push(v);
  return v;
}
// A spaceship (spaceships.js): flies like a helicopter, only much faster, climbing far quicker, and right up into
// space (above 250 m) as far as the Aegis dome overhead. Built by Orbital Forge.
function makeSpaceship({ name = 'Spaceship', model = 'skiff', color = 0xe8edf2, x = 0, z = 0, yaw = 0, military = false } = {}) {
  const ship = military ? buildMilitaryShip(model) : buildShipMesh(model, color), g = ship.group; g.rotation.order = 'YXZ'; scene.add(g);
  g.position.set(x, groundY(x, z, 0), z); g.rotation.y = yaw;
  const v = { kind: 'plane', heli: true, spaceship: true, model, name, group: g, wheels: [], speed: 0, radius: 3 * ship.size, wingSpan: 9 * ship.size, length: 11 * ship.size, maxSpeed: 100, takeoff: 0, turnRate: 1.1, ai: null, passengers: null,
    alt: g.position.y, crashed: false, prop: null, exhaust: null, glow: ship.glow, shipLights: ship.lights, climb: 22,
    ceiling: (px, pz) => Math.max(40, Math.sqrt(Math.max(0, 1350 ** 2 - ((px - 170) ** 2 + (pz - 150) ** 2))) - 25),   // the dome overhead
    plane: { throttle: 0, pitch: 0, roll: 0, yaw }, home: { x, z, yaw } };
  vehicles.push(v);
  return v;
}
function flyHelicopter(v, dt) {
  const P = v.plane, p = v.group.position, mine = v === driving;
  const up = mine ? (keys.Space ? 1 : 0) - (keys.ShiftLeft || keys.ShiftRight ? 1 : 0) : -1;
  const fwd = mine ? (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0) : 0, turn = mine ? (keys.KeyA ? 1 : 0) - (keys.KeyD ? 1 : 0) : 0;
  P.throttle = lerp(P.throttle, mine ? 1 : 0, 1 - Math.exp(-0.8 * dt));   // rotor spins up when you're in it
  const ground = groundY(p.x, p.z, v.alt), spun = P.throttle > 0.6;   // (with your height, so roofs and rooftop helipads count as ground)
  v.vy = lerp(v.vy || 0, spun ? up * (v.climb || 9) : -6, 1 - Math.exp(-2 * dt));
  v.alt = Math.min(v.ceiling ? v.ceiling(p.x, p.z) : 260, Math.max(ground, v.alt + v.vy * dt));
  const airborne = v.alt > ground + 0.3;
  v.speed = lerp(v.speed, airborne ? fwd * v.maxSpeed : 0, 1 - Math.exp(-1.2 * (v.stats?.accel || 1) * dt));
  P.yaw += turn * v.turnRate * (v.stats?.handling || 1) * dt * (spun ? 1 : 0);
  P.pitch = lerp(P.pitch, -v.speed / v.maxSpeed * 0.25, 1 - Math.exp(-3 * dt));   // nose dips when flying forward
  P.roll = lerp(P.roll, airborne ? -turn * 0.25 : 0, 1 - Math.exp(-3 * dt));
  p.x += Math.sin(P.yaw) * v.speed * dt; p.z += Math.cos(P.yaw) * v.speed * dt;
  if (v.spaceship) {   // the Aegis dome is the edge of the world: a ship that reaches it is held back (it's a shield, not a wall to crash into)
    const dx = p.x - 170, dz = p.z - 150, d3 = Math.hypot(dx, dz, v.alt);
    if (d3 > 1325) { const k = 1325 / d3; p.x = 170 + dx * k; p.z = 150 + dz * k; v.alt = Math.min(v.alt, v.alt * k); v.speed *= 0.3; }
  }
  if (v.alt < ground + 4 && collide(p, 2.4) && Math.abs(v.speed) > 12) return crashPlane(v);
  if (v.alt > ground + 0.6 && planeTouches(v, p.x, p.z, v.alt, P.yaw, 0)) { if (Math.abs(v.speed) > 15) return crashPlane(v); p.x -= Math.sin(P.yaw) * v.speed * dt * 1.5; p.z -= Math.cos(P.yaw) * v.speed * dt * 1.5; v.speed = 0; }   // helicopters and ships too: buildings, masts, trees
  p.y = v.alt;
  v.group.rotation.set(P.pitch, P.yaw, P.roll);
  if (v.rotor) { v.rotor.rotation.y += dt * 30 * P.throttle; v.tail.rotation.x += dt * 40 * P.throttle; }
  if (v.glow) { const k = P.throttle * (0.5 + Math.abs(v.speed) / v.maxSpeed + Math.max(0, v.vy) / (v.climb || 9) * 0.5); for (const f of v.glow) { f.scale.set(1, 0.3 + k, 1); f.visible = P.throttle > 0.05; } for (const l of v.shipLights || []) l.intensity = k * 2; }
}
// Temporary: your own plane parked near home instead of the car, for testing
// fast travel — same "for now, revert later" spirit as CHEAT_NO_NEEDS/SPEED.
makeAircraft({ name: 'Your plane', color: 0xf5f6fa, accent: 0xd63031, maxSpeed: 60, takeoff: 24, turn: 0.95, jet: false, home: [RUNWAY.x, RUNWAY.z - 35] });

// What an aircraft touches: its nose, tail and wingtips (turned with its heading and tilted with its roll), each a
// small circle, against the building blocks (planeBlocks) and against every collider below it. Plenty of buildings
// have no plane block, so a collider's height is found once, the first time an aircraft is over it, by looking
// straight down at what is there.
const planeTopRay = new THREE.Raycaster(), DOWN = new THREE.Vector3(0, -1, 0), planeRayFrom = new THREE.Vector3();
function colliderTop(c, x, z) {
  if (c.planeTop != null) return c.planeTop;
  if (c.baseYAt) return (c.planeTop = -1);   // floors and upper storeys: their building has its own block
  planeRayFrom.set(clamp(x, c.minX + 0.2, c.maxX - 0.2), 400, clamp(z, c.minZ + 0.2, c.maxZ - 0.2)); planeTopRay.set(planeRayFrom, DOWN); planeTopRay.far = 400; planeTopRay.camera = camera;
  let top = 0;
  for (const h of planeTopRay.intersectObjects(scene.children, true)) {
    const o = h.object, m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (!o.isMesh || (m && m.transparent && m.opacity < 0.4) || o.geometry?.boundingSphere?.radius > 400) continue;
    let mine = false; for (let n = o; n; n = n.parent) if (n === driving?.group || n === player) { mine = true; break; } if (mine) continue;
    top = h.point.y; break;
  }
  return (c.planeTop = top);
}
let planeTouched = null;   // what it last touched (for checking)
const planePts = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 0]];   // nose, tail, right tip, left tip, middle
function planeTouches(v, x, z, alt, yaw, roll = 0) {
  const half = (v.length || 8) / 2, span = (v.wingSpan || 10) / 2, s = Math.sin(yaw), c = Math.cos(yaw), cr = Math.cos(roll);
  for (const [f, r] of planePts) {
    const px = x + s * f * half - c * r * span * cr, pz = z + c * f * half + s * r * span * cr, py = alt + r * span * Math.sin(roll) * (f === 0 ? 1 : 0), rad = 1.2;
    for (const b of planeBlocks) if (px + rad > b.minX && px - rad < b.maxX && pz + rad > b.minZ && pz - rad < b.maxZ && py + 1 > (b.bottom ?? 0) && py - 1 < b.top) { if (v === driving) planeTouched = { block: b, px, pz, py }; return true; }
    if (py > 260) continue;
    for (const k of collidersAround(px, pz, rad)) {
      if (k.circleRadius != null) { if (Math.hypot(px - k.circleX, pz - k.circleZ) > k.circleRadius + rad) continue; }
      else if (!(px + rad > k.minX && px - rad < k.maxX && pz + rad > k.minZ && pz - rad < k.maxZ)) continue;
      if (py - 0.6 < colliderTop(k, px, pz)) { if (v === driving) planeTouched = { collider: k, px, pz, py }; return true; }
    }
  }
  return false;
}
function crashPlane(v) {
  const p = v.group.position.clone();
  // Flying into a building at speed brings it down
  const hitBuilding = buildings.find(b => b.alive && v.speed > 15 && p.y < b.top + 2 &&
    Math.abs(p.x - b.x) < b.w / 2 + 3 && Math.abs(p.z - b.z) < b.d / 2 + 3);
  if (hitBuilding) collapseBuilding(hitBuilding);
  impactFrame(1.2);
  fxSphere(at(p, 1), 0xff7a2f, 8, 0.6);
  fxPillar(new THREE.Vector3(p.x, groundY(p.x, p.z), p.z), 0xff5a1f, 2, 14, 0.7);
  fxCrater(p, 4);
  burst(at(p, 1), 80, [0xff5a1f, 0xffb02e, 0x333333, 0x777777], 18, 0.35, 1.2, 12, 6);
  if (v === driving) {
    exitVehicle(true);
    player.position.set(p.x + 3, 0, p.z);
    collide(player.position, 0.4);
    player.position.y = groundY(player.position.x, player.position.z);
    stats.hp -= 40 * defMul(); noteHpLoss('Plane crash');
    toast('You crashed!');
  }
  v.group.visible = false;
  v.speed = 0;
  v.crashed = true;
  addTask({ dur: 6, end: () => {   // a fresh plane appears back at the airfield
    v.crashed = false; v.alt = 0; v.group.visible = true;
    Object.assign(v.plane, { throttle: 0, pitch: 0, roll: 0, yaw: v.home.yaw });
    v.group.position.set(v.home.x, 0, v.home.z);
    v.group.rotation.set(0, v.home.yaw, 0);
  } });
}

function flyPlane(v, dt) {
  if (v.crashed) return;
  if (v.heli) return flyHelicopter(v, dt);
  const P = v.plane, p = v.group.position, mine = v === driving;
  if (mine) {
    if (keys.KeyW) P.throttle = Math.min(1, P.throttle + 0.5 * dt);
    if (keys.KeyS) P.throttle = Math.max(0, P.throttle - 0.6 * dt);
  } else P.throttle = Math.max(0, P.throttle - dt);
  const ground = groundY(p.x, p.z);
  const airborne = v.alt > ground + 0.5;
  v.speed = lerp(v.speed, P.throttle * v.maxSpeed, 1 - Math.exp(-0.5 * dt));
  if (!airborne && (!mine || (keys.KeyS && P.throttle === 0))) v.speed = Math.max(0, v.speed - 15 * dt);   // brakes

  const turn = mine ? (keys.KeyA ? 1 : 0) - (keys.KeyD ? 1 : 0) : 0;
  const pitchIn = mine ? (keys.Space ? 1 : 0) - (keys.ShiftLeft || keys.ShiftRight ? 1 : 0) : 0;
  const lift = clamp((v.speed - v.takeoff) / 10, 0, 1);   // no lift below take-off speed
  P.pitch = lerp(P.pitch, pitchIn * 0.6, 1 - Math.exp(-2 * dt));
  if (!airborne && P.pitch < 0) P.pitch = 0;
  P.yaw += turn * v.turnRate * dt * (airborne ? 1 : 0.5) * Math.min(1, v.speed / 10);
  P.roll = lerp(P.roll, airborne ? -turn * 0.6 : 0, 1 - Math.exp(-3 * dt));
  rollAircraft(P,mine?((keys.KeyQ?1:0)-(keys.KeyR?1:0)):0,airborne,dt);
  if(airborne&&P.stuntRoll)P.yaw+=Math.sin(P.stuntRoll)*.15*dt;
  // Fly back towards the city if you reach the edge of the map
  if (Math.abs(p.x) > 13000 || Math.abs(p.z) > 13000) P.yaw = lerpAngle(P.yaw, Math.atan2(-p.x, -p.z), 1 - Math.exp(-1.5 * dt));

  const climb = Math.sin(P.pitch) * v.speed * lift * 0.6 - (airborne ? (1 - lift) * 8+(1-Math.cos(P.roll+(P.stuntRoll||0)))*3 : 0);
  v.alt = Math.min(300, v.alt + climb * dt);
  p.x += Math.sin(P.yaw) * Math.cos(P.pitch) * v.speed * dt;
  p.z += Math.cos(P.yaw) * Math.cos(P.pitch) * v.speed * dt;
  const g2 = groundY(p.x, p.z);
  if (v.alt <= g2) {   // touching the ground: a hard or tilted landing is a crash
    if (airborne && (climb < -12 || Math.abs(Math.atan2(Math.sin(P.roll+(P.stuntRoll||0)),Math.cos(P.roll+(P.stuntRoll||0)))) > 0.5)) return crashPlane(v);
    v.alt = g2;
    P.pitch = Math.max(0, P.pitch);
  }
  p.y = v.alt;
  if (planeTouches(v, p.x, p.z, v.alt + (airborne ? 0 : 0.8), P.yaw, P.roll + (P.stuntRoll || 0))) {
    // in the air, or rolling fast, that's a crash; taxiing slowly into something, the plane just stops against it
    if (airborne || v.speed > 12) return crashPlane(v);
    p.x -= Math.sin(P.yaw) * v.speed * dt * 1.5; p.z -= Math.cos(P.yaw) * v.speed * dt * 1.5; v.speed = 0; P.throttle = Math.min(P.throttle, 0.05);
    if (v === driving && !v.bumpNote) { v.bumpNote = true; toast('Your wing is up against something. Turn away to get clear.'); addTask({ dur: 4, end: () => { v.bumpNote = false; } }); }
  }
  v.group.rotation.set(-P.pitch, P.yaw, P.roll+(P.stuntRoll||0));
  if (v.prop) v.prop.rotation.z += (5 + v.speed) * dt * 3;
  if (v.exhaust) v.exhaust.scale.setScalar(0.5 + P.throttle);
  if (mine && airborne && Math.random() < 0.6) spawnParticle(at(p, 1.2).addScaledVector(fwdOf(v.group), -v.length * 0.6), randUnit().multiplyScalar(0.5), 0xffffff, 0.25, 0.8);
}

// ---- Flying ad balloon ----
const adBalloon = new THREE.Group();
const adBanner = { canvas: document.createElement('canvas'), tex: null, nextDraw: 0 };
adBanner.canvas.width = 512; adBanner.canvas.height = 128;
adBanner.tex = new THREE.CanvasTexture(adBanner.canvas);
(function buildAdBalloon() {
  adBalloon.add(new THREE.Mesh(new THREE.SphereGeometry(4, 16, 12), new THREE.MeshStandardMaterial({ color: 0xff5a5a })));
  const basket = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1, 1.2), new THREE.MeshStandardMaterial({ color: 0x4a3a2a }));
  basket.position.y = -5.5;
  adBalloon.add(basket);
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.5), new THREE.MeshBasicMaterial({ map: adBanner.tex, side: THREE.DoubleSide }));
  banner.position.y = -8;
  adBalloon.add(banner);
  scene.add(adBalloon);
})();
const AD_MESSAGES = ['VISIT THE CORNER CAFÉ', 'CEDAL WORLD — YOUR STORY AWAITS', 'FRESH BREAD DAILY', 'JOIN A DUNGEON TODAY', 'NEW ELEMENTS COMING SOON'];
let adBalloonA = 0;
function updateAdBalloon(dt) {
  if(worldAdvertising){worldAdvertising.update(dt);return;}
  adBalloonA += dt * 0.04;
  adBalloon.position.set(Math.cos(adBalloonA) * 150, 36 + Math.sin(adBalloonA * 2) * 3, Math.sin(adBalloonA) * 150);
  adBalloon.rotation.y = adBalloonA + Math.PI / 2;
  if (performance.now() < adBanner.nextDraw) return;
  adBanner.nextDraw = performance.now() + 5000;
  const ctx = adBanner.canvas.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = '#c0392b'; ctx.font = 'bold 36px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(AD_MESSAGES[Math.floor(Math.random() * AD_MESSAGES.length)], 256, 64);
  adBanner.tex.needsUpdate = true;
}

function updatePlanes(dt) {
  for (const [i,p] of planes.entries()) {
    p.g.position.set(-665-i*26,1,-30);p.g.rotation.set(0,Math.PI/2,0);p.light.visible=false;
  }
}

// =====================================================================
// ENEMIES (slimes + training dummies share one hit system)
// =====================================================================
const enemies = [];
function makeEnemy(o) {
  const e = Object.assign({
    vel: new THREE.Vector3(), stun: 0, flash: 0, glow: 0, alive: true, onGround: true,
    respawn: 0, guard: 0, blocking: false, lastHit: 99, carCd: 0, label: null,
  }, o);
  e.hp = e.maxHp;
  if(e.kind==='npc'&&!e.home)e.home=e.root.position.clone();
  if (o.labelName && o.kind !== 'npc') e.label = makeLabel(o.labelName, o.kind === 'defence');   // no names or jobs floating over people: you learn who they are by meeting them
  enemies.push(e);
  return e;
}

// The core of combat: every attack goes through here.
// h = { dmg, from, kb, up, stun, heavy, impact, guardBreak }
function applyHit(e, h) {
  if (!e.alive || e.hidden) return false;
  const p = e.root.position;
  const dir = new THREE.Vector3(p.x - h.from.x, 0, p.z - h.from.z);
  if (dir.lengthSq() < 1e-4) dir.copy(fwdOf(player));
  dir.normalize();
  // Did the player actually cause this hit? AI traffic, police, raids and other
  // people's explosions must never count against (or for) the player.
  const byPlayer = h.fromPlayer !== false && !h.police;
  const fair = byPlayer && performance.now() < (e.agreedUntil || 0);   // they said yes to a fight: no crime in it, and no hard feelings
  if(byPlayer && e.kind==='npc' && !fair) reputation.record('assault',e);
  if(byPlayer && e.bully) brawlerOf(e)?.provoked();   // you hit the bully: he hits back
  let dmg = h.dmg * dmgMul()*(byPlayer?(supportSkills?.damageMultiplier||1):1);
  if (liveCatch) dmg = liveCatch.soften(e, dmg);   // (the one that has to be brought back alive)
  e.lastHit = 0;
  // Would this blow kill a resident, not just knock them out? Fists knock people out. A weapon (sword, gun), a car
  // at speed, or a single blow strong enough to fell a healthy person outright (a power) kills them.
  e.fatal = byPlayer && e.kind === 'npc' && !e.cop && !e.profession && (!!h.lethal || dmg >= e.maxHp);
  if (e.kind === 'npc' && !e.cop && !fair) society?.onHit(e, byPlayer);   // they remember, and so do the people who saw it

  // Blocking: only works against hits from the front
  if (e.blocking && e.stun <= 0 && fwdOf(e.root).dot(dir) < -0.3) {
    if (h.guardBreak) {
      e.guard = 0; e.stun = 1.6; e.blocking = false;
      popText(at(p, 2.4), 'GUARD BREAK', 'break');
      impactFrame(0.7);
    } else {
      dmg *= 0.15;
      e.guard += h.dmg * 2.5;
      e.vel.addScaledVector(dir, (h.kb || 0) * 0.2);
      popText(at(p, 2.2), 'BLOCK', 'block');
      burst(at(p, 1.3).addScaledVector(dir, -0.4), 6, [0x74b9ff, 0xffffff], 6, 0.1, 0.25, 0);
      if (byPlayer) hitStop = Math.max(hitStop, 0.03);
      e.hp -= dmg;
      if (e.guard >= 100) {
        e.guard = 0; e.stun = 2; e.blocking = false;
        popText(at(p, 2.6), 'GUARD BREAK', 'break');
      }
      if (e.hp <= 0) killEnemy(e, byPlayer);
      return true;
    }
  }

  e.hp -= dmg;
  e.flash = 1;
  e.glow = 0;
  if (e.superArmor) {   // bosses barely flinch
    e.stun = Math.max(e.stun, 0.1);
    e.vel.x += dir.x * (h.kb || 0) * 0.15;
    e.vel.z += dir.z * (h.kb || 0) * 0.15;
  } else {
    e.stun = Math.max(e.stun, h.stun ?? 0.45);
    if (e.ai) e.ai.state = 'idle';
    e.vel.x += dir.x * (h.kb || 0);
    e.vel.z += dir.z * (h.kb || 0);
    if (h.up) { e.vel.y = h.up; e.onGround = false; }
  }
  if (e.kind === 'npc' && e.cop) {   // you hit a police officer: they fight back, and it's called in
    if (byPlayer) { e.copAngry = 14; resistingUntil = performance.now() + 90000; if (!e.copWarned) { e.copWarned = true; toast('👮 "Assaulting an officer! Get on the ground!" Backup is on its way.'); } raiseWanted(Math.min(200, Math.max(60, wanted + 40))); }
    reactBystanders(p, byPlayer);
  } else if (e.kind === 'npc') {   // people run away (or square up to you), everyone nearby reacts, and the police get called
    const fighting = e.ped.state === 'brawl';
    if (!fair) reactBystanders(p, byPlayer);   // (first: it sets everyone nearby panicking, this person included)
    if (e.hp > 0 && e.hp <= 15) { e.ped.state = 'down'; e.ped.downT = 0; }
    else if (fair) { e.ped.state = 'brawl'; e.ped.brawlT = 14; }
    else if (byPlayer && e.ped.state !== 'down') {   // what they do about it is up to them (instinct.js): hit back, shout, let it go, run, call the police, or wait for another day
      const d = society?.hearts.react(e, 'hit', { hurt: Math.min(1, dmg / e.maxHp * 2), quiet: true });
      // in the middle of a fight they keep at it until they're frightened
      if (fighting && d && d.fear < d.anger) { e.ped.state = 'brawl'; e.ped.brawlT = 14; }
      else { npcActs(e, d?.act || 'run'); if (d) society.say(e, d.text); }
      const hero = society?.hearts.witness(e); if (hero) npcActs(hero.e, hero.act);
    }
    else { e.ped.state = 'panic'; e.ped.panicT = 6; }
  }

  // Damage numbers only appear for hits the player made; other people's fights and
  // traffic accidents don't pop numbers on the player's screen.
  if (byPlayer) popText(at(p, e.height + 0.3), Math.round(dmg), h.heavy ? 'heavy' : '', true);   // the only number on screen: damage you dealt
  burst(at(p, e.height * 0.6), h.heavy ? 18 : 8, [0xffffff, 0xffe08a, characters[charIdx].fx], h.heavy ? 12 : 7, 0.12, 0.3, 8);
  // Only count toward the player's own combo/ultimate-charge when the player
  // actually caused the hit — AI traffic running someone over was bumping the
  // on-screen combo counter for damage the player had nothing to do with.
  if (h.fromPlayer ?? true) {
    stats.ult = Math.min(100, stats.ult + dmg * 0.6 * (1 + prog.men * 0.08));
    registerCombo(dmg);
  }
  // The big screen-flash/shake was firing on every heavy hit regardless of target,
  // which made routine kills feel as disruptive as a boss fight. Kills (any kind)
  // never get the full flash now, even though the kill counter/combo still count.
  const killingBlow = e.hp <= 0;
  // Impact frames are removed from the game entirely. Only the player's own hits
  // get a tiny hit-stop/shake; AI traffic or other people's fights never freeze
  // or shake the player's screen.
  if (byPlayer) { hitStop = Math.max(hitStop, 0.035); shake = Math.max(shake, 0.08); }

  if (killingBlow) killEnemy(e, byPlayer);
  return true;
}

// A resident does what they decided to do about you (instinct.js, hearts.js).
function npcActs(e, act) {
  const s = e.ped; if (!s || !e.alive || s.state === 'down') return;
  s.callAfter = false;
  if (act === 'punch') { s.state = 'brawl'; s.brawlT = 14; }
  else if (act === 'run' || act === 'police' || act === 'give') { s.state = 'panic'; s.panicT = act === 'police' ? 2.5 : 6; s.callAfter = act === 'police' || (act === 'give' && Math.random() < 0.6); }   // (get away first, then phone)
  else society?.stand(e, act === 'plot' ? 1.6 : 3.2, act === 'shout');
}

// who looks after a street fighter's temper: the bully's own file, or whoever the fighter says (hunter-knows.js)
const brawlerOf = e => e.bully === true ? bully : e.bully;
function killEnemy(e, byPlayer = true) {
  if (byPlayer) hunterKnows?.killed(e);
  if(byPlayer&&!e.npcRaid&&e.kind!=='standing')system?.note('kill',e.type||e.kind||'monster');
  if(e.npcRaid){e.alive=false;e.hp=0;e.root.visible=false;e.respawn=Infinity;return;}
  if (e.kind === 'standing') {           // the standing dummy never dies
    e.hp = e.maxHp;
    popText(at(e.root.position, 2.6), 'RESET', 'info');
    return;
  }
  e.alive = false;
  e.stun = 0;
  // Counts toward the special-ability training quest (used to be slime-only, but
  // slimes were removed from the world — any real kill counts now).
  if (!specialUnlocked && e.kind !== 'npc') { specialTrainingKills = Math.min(5, specialTrainingKills + 1); localStorage.setItem('specialTrainingKills', String(specialTrainingKills)); }
  if (e.kind === 'slime') {
    e.respawn = 10;
    e.root.visible = false;
    kills++;
    gainXp(25);
  } else if (e.kind === 'wildlife') {
    e.respawn = e.animal === 'lion' ? 45 : 25;
    e.root.visible = false;
    const gold = e.animal === 'lion' ? 20 : 6;
    stats.gold += gold;
    popText(at(e.root.position, e.height + 0.6), `+${gold} gold`, 'info');
    gainXp(e.animal === 'lion' ? 30 : 12);
  } else if (e.kind === 'monster') {
    if(byPlayer)reputation.record('monster');
    if(dungeon){heroDungeonKills++;saveAlignment();}
    monsterQuestKills++;persistSupportProgress();
    e.respawn = Infinity;   // dungeon monsters stay dead
    e.root.visible = false;
    const c = at(e.root.position, e.height * 0.5);
    const col = e.mdef.horns ? [0xff4020, 0x2a0606, 0xffb02e] : [0xffe08a, 0xffffff, 0xfff2c0];
    burst(c, 40, col, 10, 0.2, 0.7, 2);
    fxSphere(c, col[0], 2.5 * e.mdef.scale, 0.35);
    if(e.type==='venomSovereign'&&dungeon?.gate.finalBoss){supportCounters.bosses++;persistSupportProgress();}
    const bonus=e.type==='venomSovereign'&&dungeon?.gate.finalBoss?poisonBossMultiplier(dungeon.entryLevel,prog.level):1;
    if(bonus===20){dungeon.secretBonus=true;toast('Secret victory: level 50 Sovereign defeat. Rewards multiplied by 20!');}
    const xp = bonus*Math.round(e.mdef.xp * (1 + e.level * 0.2));
    const gold = e.noGold ? 0 : bonus*Math.round(e.mdef.xp * 1.5 * (1 + e.level * 0.15));   // (the escort job's wolves carry no purse: the job pays you, shield-job.js)
    stats.gold += gold;
    if (gold) popText(at(e.root.position, e.height + 0.6), `+${gold} gold`, 'info');
    gainXp(xp);
    if (e.superArmor) impactFrame(1.5);
  } else if (e.kind === 'npc' && e.cop) {
    e.respawn = 1e9; popText(at(e.root.position, 2.2), 'K.O.', 'break');
    if (byPlayer) { raiseWanted(Math.min(240, Math.max(110, wanted + 50))); toast('🚨 Officer down! Every unit in the area is coming for you.'); gainXp(10); reputation.record('knockout');villainKills++; try { localStorage.setItem('villainKills', String(villainKills)); } catch {}  saveAlignment(); }
  } else if (e.kind === 'npc' && e.fatal && society?.killed(e)) {   // killed, not knocked out: they never get up again (society.js)
    e.respawn = Infinity;
    toast(`💀 ${society.citizenOf(e)?.name || 'They'} won't get up again.`);
    dispatchDeathAmbulance(e);
    gainXp(10); reputation.record('killing', e); villainKills++; try { localStorage.setItem('villainKills', String(villainKills)); } catch {} saveAlignment();
  } else if (e.kind === 'npc') {
    e.respawn = 20;
    popText(at(e.root.position, 2.2), 'K.O.', 'break');
    dispatchDeathAmbulance(e);
    // Only the player's own attacks make them a villain. A resident knocked out by
    // AI traffic, police or someone else's explosion is not the player's crime.
    if (byPlayer) {
      gainXp(10);
      reputation.record('knockout');villainKills++; localStorage.setItem('villainKills', String(villainKills));
      saveAlignment();

    }
    const n = randomCorner();   // comes back later somewhere else in town
    e.spot = cornerPos(n);
    Object.assign(e.ped, { state: 'wander', node: n, prev: null, target: cornerPos(n), stop: null, bus: null });
  } else if (e.bully) {   // the Cinder Row bully (bully.js): down for a minute, beaten for good
    e.respawn = 60;
    popText(at(e.root.position, 2.6), 'K.O.', 'break');
    if (byPlayer) { gainXp(20); brawlerOf(e)?.knockedOut(); }
  } else {
    e.respawn = 4;
    popText(at(e.root.position, 2.6), 'K.O.', 'break');
    gainXp(e.kind === 'fighter' ? 60 : 40);
  }
  e.label && (e.label.el.style.display = 'none');
}

function enemyPhysics(e, dt) {
  const p = e.root.position;
  e.vel.y -= 30 * dt;
  p.addScaledVector(e.vel, dt);
  if (collide(p, e.radius) && e.thrown > 0 && Math.hypot(e.vel.x, e.vel.z) > 10) {
    // Thrown by Psychic Grip into a wall
    e.thrown = 0;
    e.vel.x *= -0.2; e.vel.z *= -0.2;
    popText(at(p, 2.4), 'WALL SLAM', 'break');
    applyHit(e, { dmg: psyDmg() * 0.6, from: p.clone().sub(e.vel), kb: 0, stun: 1.5, heavy: true, impact: 0.8, guardBreak: true });
    burst(at(p, 1), 20, [0x8a7d66, 0xb388ff, 0xffffff], 9, 0.2, 0.5, 15, 2);
  }
  const gy = groundY(p.x, p.z) + (e.fly || 0);   // flying monsters hover
  if (p.y <= gy) {
    if (!e.onGround && e.vel.y < -14) burst(at(p, 0.1), 10, [0xb8a88a, 0x8a7d66], 5, 0.15, 0.4, 12, 3);
    p.y = gy; e.vel.y = 0; e.onGround = true;
  } else if (p.y - gy > 0.05) e.onGround = false;
  const fr = e.onGround ? 8 : 0.6;
  e.vel.x *= Math.max(0, 1 - fr * dt);
  e.vel.z *= Math.max(0, 1 - fr * dt);
}
// y (optional): how high you are. Something solid that ends below your feet or starts above your head isn't in the way
// (the same rule as collide()): the harbour bridge's concrete ramps fill the space UNDER its deck, not the road on top
// trees = false: only what is built (the woodland can be cleared)
function blockedAt(x, z, r, y = null, trees = true) {
  if (trees && woodland?.hits(x, z, r, y ?? 0)) return true;
  for (const c of collidersNear(x, z)) {
    if (y != null && c.baseYAt) { const base = c.baseYAt(x, z); if (y < base - 0.8 || y > base + 2) continue; }
    if (c.circleRadius != null) { if (Math.hypot(x - c.circleX, z - c.circleZ) < c.circleRadius + r) return true; continue; }
    const cx = clamp(x, c.minX, c.maxX), cz = clamp(z, c.minZ, c.maxZ);
    if ((x - cx) ** 2 + (z - cz) ** 2 < r * r) return true;
  }
  return false;
}
// People look ahead and steer round walls, cars and benches instead of walking into
// them; if they still get stuck for a moment they pick a new way to go.
const AVOID_ANGLES = [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, 2.0, -2.0];
function walkTowards(e, target, speed, dt) {
  const p = e.root.position;
  const d = distXZ(p, target);
  if (d < 0.3) return false;
  const want = Math.atan2(target.x - p.x, target.z - p.z), look = Math.max(0.9, (e.radius || 0.4) * 2.4);
  let heading = want;
  if (blockedAt(p.x + Math.sin(want) * look, p.z + Math.cos(want) * look, e.radius || 0.4)) {
    const side = e.avoidSide || 1;
    heading = null;
    for (const a of AVOID_ANGLES) { const h = want + a * side; if (!blockedAt(p.x + Math.sin(h) * look, p.z + Math.cos(h) * look, e.radius || 0.4)) { heading = h; break; } }
    if (heading == null) { e.avoidSide = -side; heading = want + Math.PI * 0.75 * side; }
  }
  const step = Math.min(d, speed * dt), bx = p.x, bz = p.z;
  p.x += Math.sin(heading) * step; p.z += Math.cos(heading) * step;
  e.root.rotation.y = lerpAngle(e.root.rotation.y, heading, 1 - Math.exp(-8 * dt));
  collide(p, e.radius);
  // stuck detection: barely moving for a while -> choose a new route
  const moved = Math.hypot(p.x - bx, p.z - bz);
  e.stuckT = moved < step * 0.3 ? (e.stuckT || 0) + dt : Math.max(0, (e.stuckT || 0) - dt);
  if (e.stuckT > 1.2) {
    e.stuckT = 0; e.avoidSide = -(e.avoidSide || 1);
    const s = e.ped;
    if (s && s.state === 'wander' && s.bounds) { s.node = nearestCorner(p, s.bounds); s.prev = null; s.target = cornerPos(s.node); }
  }
  return true;
}
function faceTowards(e, target, maxTurn) {
  const p = e.root.position;
  const want = Math.atan2(target.x - p.x, target.z - p.z);
  e.root.rotation.y += clamp(angleDiff(e.root.rotation.y, want), -maxTurn, maxTurn);
}

// ---- Slimes ----
// Removed from the world per feedback (they were cluttering the park). Left
// disabled rather than deleted in case a different low-level enemy wants this
// spot/logic later.
const SLIMES_ENABLED = false;
const slimeGeo = new THREE.SphereGeometry(0.7, 24, 16);
const eyeGeo = new THREE.SphereGeometry(0.09, 8, 6);
const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1b1b2f });
for (let i = 0; i < (SLIMES_ENABLED ? 8 : 0); i++) {
  const home = new THREE.Vector3(PARK.x + (rand() - 0.5) * 20, CURB, PARK.z + (rand() - 0.5) * 20);
  const root = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x55dd66, transparent: true, opacity: 0.88, roughness: 0.15 });
  const body = new THREE.Mesh(slimeGeo, mat);
  body.castShadow = true;
  body.position.y = 0.5;
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(s * 0.22, 0.15, 0.6);
    body.add(eye);
  }
  root.add(body);
  root.position.copy(home);
  scene.add(root);
  makeEnemy({ kind: 'slime', labelName: 'Slime', root, body, radius: 0.7, height: 1.2, maxHp: 40, home, hop: rand() * 6, touchCd: 0, flashMats: [mat] });
}

// ---- Wildlife: lions and snakes out in the mountains/forest ----
const WILDLIFE_DEFS = {
  lion: { label: 'Lion', radius: 0.7, height: 1.2, maxHp: 90, chase: 22, speed: 4.4, dmg: 12, kb: 9, colors: [0xc9962f, 0xb8841f], maneColor: 0x6b3e1a },
  snake: { label: 'Snake', radius: 0.4, height: 0.5, maxHp: 22, chase: 8, speed: 1.9, dmg: 5, kb: 4, colors: [0x5a7a3a, 0x3f5c2a] },
  skeleton: { label: 'Ancient Skeleton', radius: 0.5, height: 1.8, maxHp: 70, chase: 16, speed: 2.6, dmg: 14, kb: 7, colors: [0xe8e0c8, 0xdcd3b4] },
};
function addWildlife(kind, x, z) {
  const def = WILDLIFE_DEFS[kind];
  const home = new THREE.Vector3(x, CURB, z);
  const root = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: pick(def.colors), roughness: 0.85 });
  const flashMats = [mat];
  let body;
  if (kind === 'lion') {
    body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.0, 4, 10), mat);
    body.rotation.z = Math.PI / 2; body.position.y = 0.55;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), mat);
    head.position.set(0.85, 0.65, 0); body.add(head);
    const maneMat = new THREE.MeshStandardMaterial({ color: def.maneColor, roughness: 1 });
    const mane = new THREE.Mesh(new THREE.SphereGeometry(0.46, 10, 8), maneMat);
    mane.position.set(0.82, 0.62, 0); mane.scale.set(0.8, 1, 1); body.add(mane);
    flashMats.push(maneMat);
    for (const [lx, side] of [[0.5, -1], [0.5, 1], [-0.5, -1], [-0.5, 1]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 6), mat);
      leg.position.set(lx, -0.45, side * 0.3); body.add(leg);
    }
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.8, 5), mat);
    tail.position.set(-0.85, 0.2, 0); tail.rotation.z = Math.PI / 2.6; body.add(tail);
    root.add(body);
  } else if (kind === 'skeleton') {
    body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.75, 4, 8), mat);
    body.position.y = 1.0; root.add(body);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat);
    skull.position.y = 1.65; root.add(skull);
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 5), mat);
      arm.position.set(side * 0.32, 1.05, 0); root.add(arm);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.85, 5), mat);
      leg.position.set(side * 0.14, 0.42, 0); root.add(leg);
    }
  } else {
    body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 1.4, 4, 8), mat);
    body.rotation.z = Math.PI / 2; body.position.y = 0.18; root.add(body);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.38, 6), mat);
    head.rotation.z = -Math.PI / 2; head.position.set(0.9, 0.18, 0); root.add(head);
  }
  root.position.copy(home);
  scene.add(root);
  makeEnemy({ kind: 'wildlife', animal: kind, labelName: def.label, root, body: body || root, radius: def.radius,
    height: def.height, maxHp: def.maxHp, home, touchCd: 0, phase: rand() * 10, flashMats });
}
// Pets aren't safe either: monsters and wild animals go for any pet that's closer than you
// (dogs on a lead, park pets, your own companion). Returns true if it handled the attacker this frame.
function nearestPetPrey(p, playerDist, range = 14) {
  let best = null, bd = Math.min(range, playerDist);
  for (const a of parkPets) {
    if (!a.alive || a.ridden || a.kind === 'horse') continue;
    const d = distXZ(a.g.position, p);
    if (d < bd) { bd = d; best = a; }
  }
  return best;
}
function attackPet(e, pet, dmg, speed, dt, move) {
  const p = e.root.position, d = distXZ(p, pet.g.position);
  if (d > 1.4) move(pet.g.position, speed);
  e.petBiteCd = (e.petBiteCd ?? 0) - dt;
  if (d <= 1.6 && e.petBiteCd <= 0) {
    e.petBiteCd = 1.1;
    pet.hp -= dmg;
    burst(at(pet.g.position, 0.4), 8, [0xffffff, 0xb03030], 5, 0.08, 0.25, 6);
    pet.fleeT = 2;
    if (!pet.attackedWarned && distXZ(pet.g.position, player.position) < 70) {
      pet.attackedWarned = true;
      toast(pet.owner === player ? '🐕 Your dog is being attacked! Help it!' : pet.owner ? '🐕 Someone\'s dog is being attacked! The owner is screaming for help.' : `🐾 A ${pet.kind} is being attacked!`);
    }
    if (pet.hp <= 0 && pet.alive) {
      pet.alive = false; pet.g.visible = false;
      if (pet.leash) pet.leash.visible = false;
      if (distXZ(pet.g.position, player.position) < 70) toast(pet.owner === player ? '💔 Your companion dog was killed.' : pet.owner ? '💔 The dog didn\'t make it. Its owner kneels beside it.' : `💔 The ${pet.kind} was killed.`);
      if (e.animal) dispatchAnimalControl(e);
    }
  }
}
function updateWildlife(e, dt) {
  const def = WILDLIFE_DEFS[e.animal], p = e.root.position;
  const dist = distXZ(p, player.position);
  let mx = 0, mz = 0;
  const prey = e.stun <= 0 && e.onGround ? nearestPetPrey(p, inCar ? Infinity : dist, def.chase) : null;
  if (prey) {
    attackPet(e, prey, def.dmg, def.speed, dt, (target, sp) => { const d = distXZ(p, target) || 1; mx = (target.x - p.x) / d * sp; mz = (target.z - p.z) / d * sp; });
    if (mx || mz) { p.x += mx * dt; p.z += mz * dt; collide(p, e.radius); e.root.rotation.y = lerpAngle(e.root.rotation.y, Math.atan2(mx, mz), 1 - Math.exp(-8 * dt)); }
    p.y = groundY(p.x, p.z);
    return;
  }
  e.phase += dt * (e.animal === 'lion' ? 4 : 3);
  if (e.stun <= 0 && e.onGround) {
    if (!inCar && dist < def.chase && dist > 0.9) { mx = (player.position.x - p.x) / dist * def.speed; mz = (player.position.z - p.z) / dist * def.speed; }
    else { const dh = distXZ(p, e.home); if (dh > 2) { mx = (e.home.x - p.x) / dh * (def.speed * 0.5); mz = (e.home.z - p.z) / dh * (def.speed * 0.5); } }
  }
  if (mx || mz) {
    p.x += mx * dt; p.z += mz * dt;
    collide(p, e.radius);
    e.root.rotation.y = lerpAngle(e.root.rotation.y, Math.atan2(mx, mz), 1 - Math.exp(-8 * dt));
  }
  if (e.animal === 'snake') e.root.rotation.z = (mx || mz) ? Math.sin(e.phase) * 0.35 : 0;   // slither wiggle while moving
  else if (e.animal === 'lion') e.body.position.y = 0.55 + Math.abs(Math.sin(e.phase)) * (mx || mz ? 0.1 : 0);
  p.y = groundY(p.x, p.z);
  e.touchCd -= dt;
  if (!inCar && e.stun <= 0 && dist < (e.animal === 'snake' ? 1.1 : 1.6) && Math.abs(p.y - player.position.y) < 1.5 && e.touchCd <= 0) {
    hurtPlayer(def.dmg, p, def.kb, 'Attacked by a wild ' + (e.animal || 'animal'));
    dispatchAnimalControl(e);   // the animal is animal control's job, not the player's
    e.touchCd = e.animal === 'snake' ? 1.6 : 1.2;
  }
}
for (let i = 0; i < 6; i++) addWildlife('lion', -320 - rand() * 170, 590 + rand() * 360);
for (let i = 0; i < 10; i++) addWildlife('snake', -320 - rand() * 170, 590 + rand() * 360);

// ---- Training dummies ----
function makeDummy(kind, name, spot, look, maxHp) {
  const h = makeHumanoid({ ...look, real: false });   // sparring partners keep the fighting figure
  h.root.position.copy(spot);
  h.root.rotation.y = -Math.PI / 2;    // face the arena entrance (west)
  return makeEnemy({ kind, labelName: name, h, root: h.root, radius: 0.45, height: 2.0, maxHp, spot: spot.clone(),
    flashMats: h.flashMats, ai: kind === 'fighter' ? { state: 'idle', t: 0, combo: 0, cd: 1, dashCd: 2, hitDone: false } : null });
}
// Training dummies removed per feedback — that spot is now Ashford Chapel
// (see buildChapel()) instead of the practice yard.

// ---- Enemy AI ----
function updateSlime(e, dt) {
  const p = e.root.position;
  const dist = distXZ(p, player.position);
  let mx = 0, mz = 0;
  if (e.stun <= 0 && e.onGround) {
    if (!inCar && dist < 16 && dist > 0.9) {
      mx = (player.position.x - p.x) / dist * 2.8;
      mz = (player.position.z - p.z) / dist * 2.8;
    } else {
      const dh = distXZ(p, e.home);
      if (dh > 1) { mx = (e.home.x - p.x) / dh * 1.5; mz = (e.home.z - p.z) / dh * 1.5; }
    }
  }
  if (mx || mz) {
    p.x += mx * dt; p.z += mz * dt;
    collide(p, e.radius);
    e.root.rotation.y = lerpAngle(e.root.rotation.y, Math.atan2(mx, mz), 1 - Math.exp(-8 * dt));
  }
  if (e.onGround && e.stun <= 0) e.hop += dt * 6;
  const h = e.onGround ? Math.abs(Math.sin(e.hop)) : 0.6;
  e.body.position.y = 0.5 + h * 0.5;
  e.body.scale.set(1 + 0.15 * (1 - h), 0.75 + 0.25 * h, 1 + 0.15 * (1 - h));
  e.touchCd -= dt;
  if (!inCar && e.stun <= 0 && dist < 1.3 && Math.abs(p.y - player.position.y) < 1.5 && e.touchCd <= 0) {
    hurtPlayer(6, p, 6, 'Attacked by a slime');
    e.touchCd = 1;
  }
}

function updateStanding(e, dt) {
  e.lastHit += dt;
  if (e.lastHit > 3 && e.hp < e.maxHp) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.5 * dt);
  let moving = false;
  if (e.onGround && e.stun <= 0) moving = walkTowards(e, e.spot, 2, dt);
  if (!moving) e.root.rotation.y = lerpAngle(e.root.rotation.y, -Math.PI / 2, 1 - Math.exp(-3 * dt));
  animateHumanoid(e.h, e.stun > 0 ? 'stunned' : null, moving, false, e.onGround, dt);
}

function updateDefence(e, dt) {
  e.guard = Math.max(0, e.guard - 12 * dt);
  e.blocking = e.stun <= 0;
  let moving = false;
  if (e.onGround && e.stun <= 0) {
    if (distXZ(e.root.position, e.spot) > 0.5) moving = walkTowards(e, e.spot, 2, dt);
    // Turns slowly, so you can dash behind it
    if (!inCar && distXZ(e.root.position, player.position) < 15) faceTowards(e, player.position, 3.2 * dt);
  }
  animateHumanoid(e.h, e.stun > 0 ? 'stunned' : 'block', false, false, e.onGround, dt);
}

function updateFighter(e, dt) {
  const ai = e.ai, p = e.root.position;
  ai.cd -= dt; ai.dashCd -= dt;
  const dist = distXZ(p, player.position);
  const aggro = !inCar && !e.calm && dist < 16 && distXZ(player.position, e.spot) < 22;   // (the bully stays calm until you stand up to him)
  let pose = null, moving = false;

  if (e.stun > 0) {
    ai.state = 'idle'; e.glow = 0; pose = 'stunned';
  } else if (!aggro) {
    ai.state = 'idle'; e.glow = 0;
    if (e.onGround) moving = walkTowards(e, e.spot, 3, dt);
  } else if (e.onGround) {
    faceTowards(e, player.position, 10 * dt);
    ai.t += dt;
    switch (ai.state) {
      case 'idle':
        if (dist > 2.0) {
          if (dist > 6 && ai.dashCd <= 0) { ai.state = 'dash'; ai.t = 0; ai.dashCd = 4; }
          else moving = walkTowards(e, player.position, 3.8, dt);
        } else if (ai.cd <= 0) { ai.state = 'windup'; ai.t = 0; ai.combo = 0; }
        break;
      case 'dash': {
        pose = 'dash';
        const f = fwdOf(e.root);
        p.addScaledVector(f, 15 * dt);
        collide(p, e.radius);
        spawnParticle(at(p, 1), randUnit().multiplyScalar(1.5).addScaledVector(f, -3), 0xffffff, 0.12, 0.3);
        if (ai.t > 0.28 || dist < 1.6) { ai.state = 'idle'; ai.t = 0; }
        break;
      }
      case 'windup':                        // red glow = attack incoming, get ready to block or dash
        pose = 'windup';
        e.glow = ai.t / 0.5;
        if (ai.t >= 0.5) { ai.state = 'punch'; ai.t = 0; ai.hitDone = false; e.glow = 0; }
        break;
      case 'punch': {
        pose = ai.combo % 2 ? 'punchL' : 'punchR';
        const f = fwdOf(e.root);
        if (ai.t < 0.1) { p.addScaledVector(f, 4 * dt); collide(p, e.radius); }
        if (!ai.hitDone && ai.t >= 0.07) {
          ai.hitDone = true;
          const to = new THREE.Vector3(player.position.x - p.x, 0, player.position.z - p.z);
          const last = ai.combo === 2;
          if (to.length() < 2.5 && to.normalize().dot(f) > 0.3 && Math.abs(player.position.y - p.y) < 1.5) {
            const hit = (last ? 12 : 6) * (e.hitScale || 1);
            if (e.bully && stats.hp - hit < 20) { brawlerOf(e)?.spare(); pvel.addScaledVector(to, 9); playerStun = 0.6; }   // the bully beats you, he doesn't kill you: a shove, no damage
            else hurtPlayer(hit, p, last ? 16 : 4, 'Attacked by ' + (e.labelName || e.whoName || 'a fighter'));
          }
          fxSwoosh(at(p, 1.3).addScaledVector(f, 0.8), f, 0xff7675, ai.combo % 2);
        }
        if (ai.t >= 0.3) {
          ai.combo++;
          if (ai.combo < 3) { ai.t = 0; ai.hitDone = false; }
          else { ai.state = 'recover'; ai.t = 0; }
        }
        break;
      }
      case 'recover':
        if (ai.t > 0.9) { ai.state = 'idle'; ai.t = 0; ai.cd = 0.6 + Math.random() * 0.8; }
        break;
    }
  }
  animateHumanoid(e.h, pose, moving, false, e.onGround, dt);
}

// =====================================================================
// PEDESTRIANS (walk the pavements, cross at junctions, take the bus, panic when attacked)
// =====================================================================
// Pedestrians walk between the four corners of each block. A corner is {bx, bz, sx, sz}.
const PED_OUTFITS = [0x2e86de, 0xe17055, 0x6c5ce7, 0x00b894, 0xfdcb6e, 0xd63031, 0x636e72, 0xfab1a0, 0x0984e3, 0xf5f6fa];
const PED_HAIR = [0x2d1b0e, 0x4a2c17, 0x111111, 0xc8a165, 0x8e3b1f, 0xdddddd];
const PED_SKIN = [0xffdcc0, 0xf1c27d, 0xc68642, 0x8d5524, 0xe0ac69];
const PED_PANTS = [0x2d3142, 0x34495e, 0x1e272e, 0x6d4c41, 0x2f3640];
const SIDE = 11;
const HIDDEN = new THREE.Vector3(9999, -500, 9999);
const cornerPos = n => new THREE.Vector3(n.bx * 40 + 20 + n.sx * (n.bz>=16?11:SIDE), CURB, n.bz * 40 + 20 + n.sz * (n.bz>=16?11:SIDE));
// Block-grid bounds pedestrians are allowed to wander within. Main town is the
// original/default; Riverside and the Capital get their own so their peds don't
// try to wander into the water between districts.
const MAIN_BOUNDS = { bx0: -4, bx1: 3, bz0: -4, bz1: 3 };
const RIVERSIDE_BOUNDS = { bx0: -2, bx1: 1, bz0: 16, bz1: 18 };
const CAPITAL_BOUNDS = { bx0: 3, bx1: 10, bz0: 17, bz1: 22 };
const randomCorner = (b = MAIN_BOUNDS) => ({ bx: b.bx0 + Math.floor(Math.random() * (b.bx1 - b.bx0 + 1)), bz: b.bz0 + Math.floor(Math.random() * (b.bz1 - b.bz0 + 1)), sx: pick([-1, 1]), sz: pick([-1, 1]) });
function nearestCorner(p, b = MAIN_BOUNDS) {
  const bx = clamp(Math.floor(p.x / 40), b.bx0, b.bx1), bz = clamp(Math.floor(p.z / 40), b.bz0, b.bz1);
  return { bx, bz, sx: p.x >= bx * 40 + 20 ? 1 : -1, sz: p.z >= bz * 40 + 20 ? 1 : -1 };
}
function nextCorner(n, prev, b = MAIN_BOUNDS) {
  const opts = [{ ...n, sx: -n.sx }, { ...n, sz: -n.sz }];                                   // walk along the block
  if (n.bx + n.sx >= b.bx0 && n.bx + n.sx <= b.bx1) opts.push({ bx: n.bx + n.sx, bz: n.bz, sx: -n.sx, sz: n.sz }); // cross the road
  if (n.bz + n.sz >= b.bz0 && n.bz + n.sz <= b.bz1) opts.push({ bx: n.bx, bz: n.bz + n.sz, sx: n.sx, sz: -n.sz });
  const same = (a, b2) => b2 && a.bx === b2.bx && a.bz === b2.bz && a.sx === b2.sx && a.sz === b2.sz;
  // never take a stretch of pavement that something has been built across (houses, kiosks, sites...)
  const clear = opts.filter(o => !pavementBlocked(n, o));
  const pool = clear.length ? clear : opts;
  const f = pool.filter(o => !same(o, prev));
  return pick(f.length ? f : pool);
}

// Is the straight walk from corner a to corner b blocked by a wall or a house? (checked every half metre, cached
// until the set of colliders changes, since the city keeps building)
const pavementCache = new Map(); let pavementColCount = -1;
function pavementBlocked(a, b) {
  if (pavementColCount !== colliders.length) { pavementCache.clear(); pavementColCount = colliders.length; }
  const key = `${a.bx},${a.bz},${a.sx},${a.sz}>${b.bx},${b.bz},${b.sx},${b.sz}`;
  if (pavementCache.has(key)) return pavementCache.get(key);
  const A = cornerPos(a), Bp = cornerPos(b), L = distXZ(A, Bp); let blocked = false;
  for (let t = 0; t <= L && !blocked; t += 0.5) { const q = new THREE.Vector3(A.x + (Bp.x - A.x) * t / L, 0, A.z + (Bp.z - A.z) * t / L); if (blockedAt(q.x, q.z, 0.3) || houseAt(q, 0.3)) blocked = true; }
  pavementCache.set(key, blocked); return blocked;
}
const peds = [];
function addPedPopulation(count, bounds) {
  for (let i = 0; i < count; i++) {
    const h = makeHumanoid({ outfit: pick(PED_OUTFITS), hair: pick(PED_HAIR), skin: pick(PED_SKIN), pants: pick(PED_PANTS) });
    h.rig.scale.setScalar(0.82 + Math.random() * 0.14);
    const start = randomCorner(bounds), next = nextCorner(start, null, bounds);
    h.root.position.lerpVectors(cornerPos(start), cornerPos(next), Math.random());
    peds.push(makeEnemy({ kind: 'npc', h, root: h.root, radius: 0.35, height: 1.9, maxHp: 50, flashMats: h.flashMats,
      ped: { state: 'wander', node: next, prev: start, target: cornerPos(next), speed: 1.2 + Math.random() * 0.6, panicT: 0, waitT: 0, stop: null, bus: null, bounds } }));
  }
}
addPedPopulation(34, MAIN_BOUNDS);
addPedPopulation(10, RIVERSIDE_BOUNDS);
addPedPopulation(18, CAPITAL_BOUNDS);
addPedPopulation(12, { bx0: -2, bx1: -2, bz0: 1, bz1: 1 });   // students attending Ashford School

// Crimes the player didn't commit are handled by the city's own services instead of
// being pinned on the player: the police come and arrest an AI driver who hits a
// resident, and animal control comes to take away a wild animal that attacks.
const responseUnits = { police: 0, animal: 0 };
function serviceDepot(pos) {
  // Units set off from a road junction a couple of blocks from the scene (towards
  // the nearest police station), so they're on the road network and arrive quickly.
  const station = civicBuildings.filter(b => b.type === 'police').sort((a, b) => distXZ(a, pos) - distXZ(b, pos))[0];
  const toward = station ? new THREE.Vector3(station.x - pos.x, 0, station.z - pos.z) : new THREE.Vector3(1, 0, 1);
  if (toward.lengthSq() < 1) toward.set(1, 0, 1);
  toward.normalize().multiplyScalar(Math.min(80, toward.length() || 80));
  const depot = new THREE.Vector3(Math.round((pos.x + toward.x) / 40) * 40, 0, Math.round((pos.z + toward.z) / 40) * 40);
  depot.y = groundY(depot.x, depot.z);
  return depot;
}
function playerNear(pos, range = 120) { return distXZ(player.position, pos) < range; }
// Shared "drive out, deal with it on the spot, drive back" behaviour for service units.
function dispatchServiceUnit({ kind, color, getTarget, arriveRange = 7, onArrive, onSceneDone, onCancel, sceneTime = 4, label }) {
  const start = getTarget();
  if (!start) return false;
  // Police come from the nearest police station; others set off from a road junction a couple of blocks away (towards
  // the station). Either way it starts on the road outside and drives there along the roads, then goes back the same way.
  const station = label === 'police' ? civicBuildings.filter(b => b.type === 'police').sort((a, b) => distXZ(a, start) - distXZ(b, start))[0] : null;
  let from = station ? new THREE.Vector3(station.x, 0, station.z) : null;
  if (!from) { const d = serviceDepot(start).sub(start).setY(0); if (d.lengthSq() < 1) d.set(1, 0, 1); from = start.clone().addScaledVector(d.normalize(), 220); }   // (far enough off that you don't see it appear)
  const home = roadStart(from, start);
  const unit = makeVehicle(kind, color);
  unit.ai = null; unit.taskDriven = true; unit.serviceUnit = label;
  unit.group.position.copy(home);
  const st = { phase: 1, sceneT: 0, actors: [], nav: {}, back: {}, sirens: label === 'police' };
  addTask({ dur: 900, update(dt, t, task) {
    const p = unit.group.position;
    if (unit === driving || unit.stolen) { st.stolen = true; task.t = task.dur; return; }   // someone's taken it: the job's off (end() below)
    if (st.phase === 1) {
      const target = getTarget();
      if (!target) { st.phase = 3; onCancel?.(); return; }
      if (distXZ(p, target) > arriveRange && !serviceDrive(unit, st.nav, target, dt, st.sirens ? 17 : 12, st.sirens)) return;   // (there, or as near as it can drive)
      unit.speed = 0; st.phase = 2; st.actors = onArrive(unit) || [];
    } else if (st.phase === 2) {
      st.sceneT += dt;
      for (const a of st.actors) animateHumanoid(a, null, false, false, true, dt);
      if (st.sceneT >= sceneTime) {
        for (const a of st.actors) disposeObj(a.root);
        st.actors = []; onSceneDone?.(); st.phase = 3;
      }
    } else if (serviceDrive(unit, st.back, home, dt, 12, false) || distXZ(p, home) < 3) task.t = task.dur;   // back where it came from: it's gone in
  }, end() {
    for (const a of st.actors) disposeObj(a.root);
    if (st.phase === 1) onCancel?.(); else if (st.phase === 2) onSceneDone?.();
    if (st.stolen) { unit.taskDriven = false; unit.serviceUnit = null; return; }   // the thief keeps it
    const i = vehicles.indexOf(unit); if (i >= 0) vehicles.splice(i, 1); disposeObj(unit.group);
  } });
  return true;
}
// Can a vehicle drive straight from a to b (open ground: no building, wall or fence in the way)?
function openLine(a, b, r = 1.8) { const L = distXZ(a, b); for (let t = 0; t <= L; t += 1.5) { const x = a.x + (b.x - a.x) * t / L, z = a.z + (b.z - a.z) * t / L; if (blockedAt(x, z, r)) return false; } return true; }   // (r: half a vehicle's width, and a bit)
// Where a service vehicle joins the road network on its way from 'from' towards 'to'.
function roadStart(from, to) { const s = roadRouter(from, to)?.[0] || from; return new THREE.Vector3(s.x, groundY(s.x, s.z), s.z); }
// Drive a service vehicle to a spot along the roads (re-planned when the spot moves away from the end of the route),
// the last bit straight to the spot. sirens: blue lights (doesn't stop for red lights). Returns true once there.
function serviceDrive(v, nav, target, dt, top, sirens) {
  nav.age = (nav.age || 0) + dt;
  const end = nav.route?.pts[nav.route.pts.length - 1];
  if (!nav.route || (end && distXZ(end, target) > 25 && nav.age > 3)) {
    const pts = roadRouter(v.group.position, target) || [], last = pts[pts.length - 1] || v.group.position;
    // the last bit off the road (onto the pavement, the grass): only if nothing's in the way; otherwise it stops as near as it can get
    nav.short = !openLine(last, target) && distXZ(last, target) > 6;
    nav.route = { pts: nav.short ? pts : [...pts, new THREE.Vector3(target.x, 0, target.z)], i: 0 }; nav.age = 0;
  }
  return followRoute(v, nav.route, dt, top, !sirens);
}
function dispatchPoliceArrest(offender, reason) {
  if (offender.arrestPending || offender.serviceUnit || offender === driving || responseUnits.police >= 2) return;
  if (['police', 'ambulance', 'tank', 'bus'].includes(offender.kind)) return;
  offender.arrestPending = true; responseUnits.police++;
  // The driver pulls over and waits for the police.
  offender.speed = 0; if (offender.ai) offender.ai.parked = true;
  if (playerNear(offender.group.position)) toast(`Police are on the way to arrest a driver (${reason}).`);
  const ok = dispatchServiceUnit({
    kind: 'police', color: 0xf5f6fa, label: 'police', getTarget: () => offender.group.position,
    onArrive(unit) {
      const side = new THREE.Vector3(Math.cos(offender.group.rotation.y), 0, -Math.sin(offender.group.rotation.y)).multiplyScalar(2);
      const officer = makeHumanoid({ outfit: 0x243c58, hair: 0x382d24, pants: 0x1c2f43 });
      const suspect = makeHumanoid({ outfit: 0x8e8e8e, hair: 0x2b1d14, pants: 0x3a3a3a });
      for (const [h, off] of [[suspect, side], [officer, side.clone().multiplyScalar(1.7)]]) {
        h.root.position.copy(offender.group.position).add(off); h.root.position.y = groundY(h.root.position.x, h.root.position.z);
        h.root.lookAt(offender.group.position.x, h.root.position.y, offender.group.position.z);
      }
      if (playerNear(offender.group.position)) society?.news(`Police arrested a driver near ${placeNear(offender.group.position.x, offender.group.position.z)}.`);
      return [officer, suspect];
    },
    onSceneDone() {
      offender.arrestPending = false; responseUnits.police = Math.max(0, responseUnits.police - 1);
      if (playerNear(offender.group.position)) toast('The police have arrested the driver. Their car has been impounded.');
    },
    onCancel() { offender.arrestPending = false; responseUnits.police = Math.max(0, responseUnits.police - 1); },
  });
  if (!ok) { offender.arrestPending = false; responseUnits.police = Math.max(0, responseUnits.police - 1); }
}
// A resident caught committing a crime (society.js): a patrol car comes and takes them away.
function arrestPed(e, done) {
  if (responseUnits.police >= 2) return false;
  responseUnits.police++;
  const ok = dispatchServiceUnit({
    kind: 'police', color: 0xf5f6fa, label: 'police', getTarget: () => e.root.position,
    onArrive(unit) {
      const officer = makeHumanoid({ outfit: 0x243c58, hair: 0x382d24, pants: 0x1c2f43 });
      officer.root.position.copy(e.root.position).add(new THREE.Vector3(1.1, 0, 0)); officer.root.position.y = groundY(officer.root.position.x, officer.root.position.z);
      officer.root.lookAt(e.root.position.x, officer.root.position.y, e.root.position.z);
      if (playerNear(e.root.position, 60)) society?.news(`Police arrested a thief near ${placeNear(e.root.position.x, e.root.position.z)}.`);
      return [officer];
    },
    onSceneDone() { responseUnits.police = Math.max(0, responseUnits.police - 1); done(); },
    onCancel() { responseUnits.police = Math.max(0, responseUnits.police - 1); },
  });
  if (!ok) responseUnits.police = Math.max(0, responseUnits.police - 1);
  return !!ok;
}
function dispatchAnimalControl(animal) {
  if (animal.controlPending || !animal.alive || responseUnits.animal >= 2) return;
  animal.controlPending = true; responseUnits.animal++;
  const name = animal.animal || 'animal';
  toast(`Animal control has been called for the ${name}.`);
  const ok = dispatchServiceUnit({
    kind: 'car', color: 0xf2a900, label: 'animal-control',
    getTarget: () => animal.alive ? animal.root.position : null,
    arriveRange: 8,
    onArrive() {
      const warden = makeHumanoid({ outfit: 0xf2a900, hair: 0x4a3426, pants: 0x2f3b2f });
      warden.root.position.copy(animal.root.position).add(new THREE.Vector3(1.6, 0, 0));
      warden.root.position.y = groundY(warden.root.position.x, warden.root.position.z);
      warden.root.lookAt(animal.root.position.x, warden.root.position.y, animal.root.position.z);
      // Captured: the animal is taken away safely (no reward or penalty for the player).
      animal.alive = false; animal.root.visible = false; animal.respawn = 120;
      if (animal.label) animal.label.el.style.display = 'none';
      return [warden];
    },
    onSceneDone() {
      animal.controlPending = false; responseUnits.animal = Math.max(0, responseUnits.animal - 1);
      toast(`Animal control has safely taken the ${name} away.`);
    },
    onCancel() { animal.controlPending = false; responseUnits.animal = Math.max(0, responseUnits.animal - 1); },
  });
  if (!ok) { animal.controlPending = false; responseUnits.animal = Math.max(0, responseUnits.animal - 1); }
}

// Bystanders react to nearby violence/explosions like real people would instead
// of only the directly-hit ped panicking: close by, people flee; a bit further
// out, some pull out a phone to film it and some call it in to the police.
// residents only use a phone they own (belongings.js); anyone who isn't a resident is assumed to have one
const hasPhone = e => { const c = society?.citizenOf(e); return !c || !!c.phone; };
function reactBystanders(center, criminal) {
  for (const o of peds) {
    if (!o.alive || o.hidden) continue;
    if (['boarding', 'riding', 'down', 'cpr', 'brawl'].includes(o.ped.state)) continue;
    const d = distXZ(o.root.position, center);
    if (d < 15) { o.ped.state = 'panic'; o.ped.panicT = 5 + Math.random() * 2; }
    else if (d < 45 && o.ped.state !== 'panic') {
      // no phone, no call and no video: they just watch (a resident has one only if they bought one)
      const r = hasPhone(o) ? Math.random() : 1;
      // Remember whether this was the player's crime: a witness phoning in a car
      // crash or someone else's fight must not put the player on the wanted list.
      if (r < 0.3) { o.ped.state = 'call'; o.ped.reportsPlayer = !!criminal; o.ped.reactT = 4 + Math.random() * 3; o.ped.lookAt = center.clone(); }
      else if (r < 0.6) { o.ped.state = 'record'; o.ped.reactT = 5 + Math.random() * 4; o.ped.lookAt = center.clone(); }
    }
  }
  if (criminal) raiseWanted();
}
// A badly hurt NPC goes 'down' instead of just fleeing; a nearby bystander will
// come give CPR, and if nobody's close (or CPR runs long enough) an ambulance
// gets called in from the hospital to pick them up.
function dispatchAmbulance(victim) {
  if (!HOSPITAL_POS || victim.ped.ambulanceDispatched) return;
  victim.ped.ambulanceDispatched = true;
  const dest = victim.root.position.clone();
  toast('An ambulance has been dispatched to the scene.');
  ambulanceRun(dest, () => {
    victim.hidden = true; victim.root.visible = false; victim.root.position.copy(HIDDEN);
    victim.ped.state = 'rescued'; victim.alive = true; victim.hp = victim.maxHp;
    toast('Patient loaded — ambulance is heading back to the hospital.');
  }, () => { victim.ped.ambulanceDispatched = false; victim.ped.helperAssigned = false; });   // its ambulance was stolen: another is called
}
// An ambulance leaves the hospital, drives to dest along the roads (blue lights), does pickUp() there, and drives
// back to the hospital, where it goes in. If someone steals it on the way, onStolen() (the job's off; they keep it).
function ambulanceRun(dest, pickUp, onStolen) {
  const amb = makeVehicle('ambulance', 0xffffff);
  amb.ai = null; amb.taskDriven = true;
  const home = roadStart(HOSPITAL_POS, dest);
  amb.group.position.copy(home);
  const st = { phase: 1, nav: {}, back: {} };
  addTask({ dur: 900, update(dt, t, task) {
    if (amb === driving || amb.stolen) { st.stolen = true; task.t = task.dur; return; }
    if (st.phase === 1) { if (serviceDrive(amb, st.nav, dest, dt, 15, true) || distXZ(amb.group.position, dest) < 9) { amb.speed = 0; st.phase = 2; pickUp?.(); } }   // (it pulls up beside them; the crew walk the last few metres)
    else if (serviceDrive(amb, st.back, home, dt, 13, false) || distXZ(amb.group.position, home) < 3) task.t = task.dur;
  }, end() {
    if (st.stolen) { amb.taskDriven = false; if (st.phase === 1) onStolen?.(); return; }
    const i = vehicles.indexOf(amb); if (i >= 0) vehicles.splice(i, 1); disposeObj(amb.group);
  } });
}
// A killed NPC used to just lie there, then silently teleport to a new spot
// once its respawn timer ran out. Now an ambulance actually comes for the
// body — purely visual, doesn't touch the existing alive/respawn timing.
function dispatchDeathAmbulance(e) {
  if (!HOSPITAL_POS) return;
  ambulanceRun(e.root.position.clone(), () => { if (e.h) e.root.visible = false; });   // only if still the same body — e.respawn's own reset will re-show it later
}
function updatePed(e, dt) {
  const s = e.ped, p = e.root.position;
  if (s.state === 'cop') return;   // officers on foot are run by policeOnFoot()
  if (s.state === 'soc') return;   // chatting, sweeping, protesting, stealing...: society.js is driving them
  // Skip full pathing/animation work for ordinary wandering peds far from the
  // player — with 4 separate populated districts, most of them aren't visible
  // at any given moment anyway. Anything mid-reaction (panic, down, boarding,
  // etc.) still updates normally regardless of distance.
  if (s.state === 'wander' && distXZ(p, player.position) > 120) return;
  let moving = false, speed = s.speed * (society?.speedOf(e) || 1);   // everyone walks at their own pace (society.js)
  // People with a phone now and then take it out and scroll as they walk (or stand and text).
  s.phoneT ??= 4 + Math.random() * 30;
  s.phoneT -= dt;
  if (s.phoneT <= 0) { e.h.usingPhone = !e.h.usingPhone && hasPhone(e); s.phoneT = e.h.usingPhone ? 4 + Math.random() * 10 : 12 + Math.random() * 35; }
  if (s.state !== 'wander' && s.state !== 'chat') e.h.usingPhone = false;
  if (e.h.usingPhone) speed *= 0.7;
  if (e.stun > 0 || !e.onGround) { animateHumanoid(e.h, e.stun > 0 ? 'stunned' : null, false, false, e.onGround, dt); return; }
  switch (s.state) {
    case 'brawl': {   // squaring up to you: chases you and throws punches, gives up after a while or if you get away
      s.brawlT -= dt; s.punchCd = (s.punchCd || 0) - dt;
      const tp = player.position, d = distXZ(p, tp);
      if (s.brawlT <= 0 || d > 25 || inCar || stats.hp <= 0) { s.state = 'wander'; s.node = nearestCorner(p, s.bounds); s.prev = null; s.target = cornerPos(s.node); break; }
      e.root.rotation.y = lerpAngle(e.root.rotation.y, Math.atan2(tp.x - p.x, tp.z - p.z), 1 - Math.exp(-10 * dt));
      if (d > 1.25) { moving = walkTowards(e, tp, 3.8, dt); animateHumanoid(e.h, null, moving, true, e.onGround, dt); break; }
      if (s.punchCd <= 0) { s.punchCd = 0.9 + Math.random() * 0.5; s.punchT = 0.3; s.left = !s.left; hurtPlayer(4 + Math.random() * 4, p, 4, 'Beaten up in a street fight'); }
      s.punchT = (s.punchT || 0) - dt; animateHumanoid(e.h, s.punchT > 0 ? (s.left ? 'punchL' : 'punchR') : null, false, false, e.onGround, dt);
      break;
    }
    case 'down': {
      s.downT = (s.downT || 0) + dt;
      animateHumanoid(e.h, 'stunned', false, false, e.onGround, dt);
      if (s.downT > 1.5 && !s.helperAssigned) {
        s.helperAssigned = true;
        const helper = peds.find(o => o !== e && o.alive && !o.hidden && o.ped.state === 'wander' && distXZ(o.root.position, p) < 25);
        if (helper) { helper.ped.state = 'cpr'; helper.ped.cprTarget = e; helper.ped.cprT = 0; }
        else dispatchAmbulance(e);
      }
      break;
    }
    case 'chat': {animateHumanoid(e.h,null,false,false,e.onGround,dt);break;}
    case 'personalCall': {s.reactT-=dt;animateHumanoid(e.h,'phone',false,false,e.onGround,dt);if(s.reactT<=0)s.state='wander';break;}
    case 'call': case 'record': {
      s.reactT -= dt;
      if (s.lookAt) e.root.rotation.y = lerpAngle(e.root.rotation.y, Math.atan2(s.lookAt.x - p.x, s.lookAt.z - p.z), 1 - Math.exp(-4 * dt));
      animateHumanoid(e.h, 'phone', false, false, e.onGround, dt);
      if (s.reactT <= 0) {
        if (s.state === 'call' && s.reportsPlayer) raiseWanted(30);
        s.reportsPlayer = false;
        s.state = 'wander'; s.node = nearestCorner(p, s.bounds); s.prev = null; s.target = cornerPos(s.node);
      }
      break;
    }
    case 'cpr': {
      const victim = s.cprTarget;
      if (!victim || !victim.alive || victim.ped.state !== 'down') { s.state = 'wander'; s.node = nearestCorner(p, s.bounds); s.prev = null; s.target = cornerPos(s.node); break; }
      const vp = victim.root.position;
      if (distXZ(p, vp) > 1.2) { moving = walkTowards(e, vp, 2, dt); animateHumanoid(e.h, null, moving, false, e.onGround, dt); break; }
      s.cprT = (s.cprT || 0) + dt;
      animateHumanoid(e.h, 'cpr', false, false, e.onGround, dt);
      if (s.cprT > 6 && !victim.ped.ambulanceDispatched) dispatchAmbulance(victim);
      if (victim.ped.state === 'rescued') { s.state = 'wander'; s.node = nearestCorner(p, s.bounds); s.prev = null; s.target = cornerPos(s.node); }
      break;
    }
    case 'panic': {
      s.panicT -= dt;
      const away = new THREE.Vector3(p.x - player.position.x, 0, p.z - player.position.z);
      if (away.lengthSq() < 0.01) away.set(1, 0, 0);
      speed = 5.5;
      moving = walkTowards(e, p.clone().addScaledVector(away.normalize(), 3), speed, dt);
      if (s.panicT <= 0 && s.callAfter) { s.callAfter = false; if (hasPhone(e)) { s.state = 'call'; s.reportsPlayer = true; s.reactT = 4 + Math.random() * 2; s.lookAt = player.position.clone(); break; } }   // far enough: now they report you
      if (s.panicT <= 0) { s.state = 'wander'; s.node = nearestCorner(p, s.bounds); s.prev = null; s.target = cornerPos(s.node); }
      break;
    }
    case 'wander':
    case 'toStop':
      if (s.idleT > 0) { s.idleT -= dt; animateHumanoid(e.h, null, false, false, e.onGround, dt); break; }   // stopped for a moment: looking around, checking the way
      if(!junctionControl.pedestrianMayCross(p,s.target)){animateHumanoid(e.h,null,false,false,true,dt);break;}
      moving = walkTowards(e, s.target, speed, dt);
      if (distXZ(p, s.target) < 0.5) {
        if (s.state === 'toStop') { s.state = 'waiting'; s.waitT = 0; break; }
        if (s.state === 'wander' && Math.random() < 0.1) s.idleT = 1.5 + Math.random() * 3;
        const stop = busStops.find(b => distXZ(b.wait, p) < 25 && b.waiting.length < 4);
        if (stop && Math.random() < 0.35) {   // decide to catch the bus
          s.state = 'toStop'; s.stop = stop;
          stop.waiting.push(e);
          s.target = stop.wait.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.5, 0, (Math.random() - 0.5) * 1.5));
        } else {
          let n = nextCorner(s.node, s.prev, s.bounds);
          const goal = society?.goal(e);   // heading to work in the day, home in the evening: lean towards it
          if (goal) for (let k = 0; k < 2; k++) { const m = nextCorner(s.node, s.prev, s.bounds); if (distXZ(cornerPos(m), goal) < distXZ(cornerPos(n), goal)) n = m; }
          s.prev = s.node; s.node = n; s.target = cornerPos(n);
        }
      }
      break;
    case 'waiting':
      s.waitT += dt;
      e.root.rotation.y = lerpAngle(e.root.rotation.y, s.stop.face, 1 - Math.exp(-4 * dt));
      if (s.waitT > 70) {   // gave up on the bus
        s.stop.waiting = s.stop.waiting.filter(x => x !== e);
        s.state = 'wander'; s.node = nearestCorner(p, s.bounds); s.prev = null; s.target = cornerPos(s.node);
      }
      break;
    case 'boarding': {
      const door = busDoor(s.bus);
      speed = 2.5;
      moving = walkTowards(e, door, speed, dt);
      if (distXZ(p, door) < 0.9 && s.bus.ai) {
        s.state = 'riding';
        e.hidden = true; e.root.visible = false;
        p.copy(HIDDEN);
        s.bus.passengers.push(e);
      } else if (!s.bus.ai || s.bus.ai.stopTimer <= 0) {   // missed it
        s.state = 'toStop'; s.target = s.stop.wait.clone();
        s.stop.waiting.push(e);
      }
      break;
    }
  }
  animateHumanoid(e.h, null, moving, speed > 3, true, dt);
}

// Level of detail: residents and monsters far from you think less often (and catch up on the
// time they skipped), which saves several ms per frame in a world of 600+ characters.
let enemyLodFrame = 0;
function updateEnemies(dt) {
  enemyLodFrame++;
  const focus = inCar && driving ? driving.group.position : player.position;
  for (let i = 0; i < enemies.length; i++) {
    const e = enemies[i], p = e.root.position;
    const d = Math.abs(p.x - focus.x) + Math.abs(p.z - focus.z);
    const k = 1 + optimiser.level * 0.5, step = d < 140 / k ? 1 : d < 300 / k ? 2 : optimiser.level >= 2 ? 8 : 4;   // far monsters think less often, more so when the optimiser is easing the load
    e.lodDt = (e.lodDt || 0) + dt;
    if (step > 1 && (enemyLodFrame + i) % step !== 0) continue;
    const edt = Math.min(e.lodDt, 0.25);
    e.lodDt = 0;
    updateEnemy(e, edt);
  }
}
function updateEnemy(e, dt) {
  {
    e.flash = Math.max(0, e.flash - dt * 5);
    e.stun = Math.max(0, e.stun - dt);
    e.carCd -= dt;
    e.thrown = Math.max(0, (e.thrown || 0) - dt);
    if (e.hidden) return;                                     // riding a bus
    if (e.held && action?.name !== 'psy') e.held = false;
    if (e.held) { for (const m of e.flashMats) m.emissive.setRGB(0.35, 0.1, 0.6); return; }   // floating in Psychic Grip

    if (!e.alive) {
      e.respawn -= dt;
      if (e.h) {   // dummy lying on the ground after a K.O.
        e.h.rig.rotation.x = lerp(e.h.rig.rotation.x, -Math.PI / 2, 1 - Math.exp(-8 * dt));
        e.h.rig.position.y = 0.25;
      }
      if (e.respawn <= 0) {
        e.alive = true; e.hp = e.maxHp; e.vel.set(0, 0, 0); e.guard = 0;
        e.root.position.copy(e.spot || e.home);
        e.root.visible = true;
        if (e.h) e.h.rig.rotation.set(0, 0, 0);
        if (e.h && e.kind !== 'npc' && !e.bully) { e.root.rotation.y = -Math.PI / 2; popText(at(e.root.position, 2.4), 'RESET', 'info'); }
      }
      return;
    }

    enemyPhysics(e, dt);
    if (e.kind === 'slime') updateSlime(e, dt);
    else if (e.kind === 'wildlife') updateWildlife(e, dt);
    else if (e.kind === 'standing') updateStanding(e, dt);
    else if (e.kind === 'defence') updateDefence(e, dt);
    else if (e.kind === 'npc') updatePed(e, dt);
    else if (e.kind === 'monster') updateMonster(e, dt);
    else updateFighter(e, dt);

    if (e.h) {   // flinch backwards when hit, wobble while stunned
      e.h.rig.rotation.x = lerp(e.h.rig.rotation.x, -0.35 * e.flash, 1 - Math.exp(-20 * dt));
      e.h.rig.rotation.z = e.stun > 0 ? Math.sin(performance.now() / 50) * 0.08 : 0;
    }
    for (const m of e.flashMats) m.emissive.setRGB(e.flash + e.glow * 0.9, e.flash * 0.9, e.flash * 0.9);


  }
}

function updateLabels() {
  for (const e of enemies) {
    if (!e.label) continue;
    const el = e.label.el;
    const show = e.alive && distXZ(e.root.position, camera.position) < 40 && (e.kind !== 'slime' || e.hp < e.maxHp);
    const s = show && toScreen(at(e.root.position, e.height + 0.35));
    if (!s) { el.style.display = 'none'; continue; }
    el.style.display = 'block';
    el.style.left = s.x + 'px';
    el.style.top = s.y + 'px';
    e.label.hp.style.width = clamp(e.hp / e.maxHp * 100, 0, 100) + '%';
    if (e.label.guard) e.label.guard.style.width = clamp(e.guard, 0, 100) + '%';
  }
}

// =====================================================================
// PLAYER COMBAT
// =====================================================================
// Every health loss records why, so the stats panel can tell the player what is
// hurting them instead of HP silently going down.
let hpLossReason = '', hpLossAt = -Infinity;
function noteHpLoss(reason) { hpLossReason = reason; hpLossAt = performance.now(); }
function hurtPlayer(dmg, from, kb, reason = 'Attacked') {
  if(inCar&&driving){monsterEnvironmentDamage(driving.group.position,dmg,2);return;}
  if (iFrames > 0) return;
  dmg *= defMul()*(supportSkills?.defenseMultiplier||1)*(adventureServices?.armour||1)*(bloodArmour>0?0.5:1);
  // High defense can knock dmg down near zero; it still rounded to "0" in the
  // taken-damage popup along with a full flash/stun/knockback for nothing.
  if (dmg < 0.5) return;
  const dir = new THREE.Vector3(player.position.x - from.x, 0, player.position.z - from.z).normalize();
  if (playerBlocking && fwdOf(player).dot(dir) < -0.3) {
    dmg *= 0.2; kb *= 0.3;
    popText(at(player.position, 2.2), 'BLOCK', 'block');
    burst(at(player.position, 1.3).addScaledVector(dir, -0.4), 6, [0x74b9ff, 0xffffff], 6, 0.1, 0.25, 0);
  } else {
    playerStun = 0.35;
    if (action && !action.superArmor) action = null;
    $('hurt').style.opacity = 1;
    setTimeout(() => $('hurt').style.opacity = 0, 150);
    popText(at(player.position, 2.2), Math.round(dmg), 'taken');
  }
  if (shieldJob?.spare(dmg) || liveCatch?.spare(dmg)) return;   // (the escort job's wolves leave you for dead: it never costs a whole life)
  stats.hp -= dmg; noteHpLoss(reason);
  pvel.addScaledVector(dir, kb);
  shake = Math.max(shake, 0.2);
}

function startAction(a) { action = Object.assign({ t: 0, hits: new Set() }, a); }

// Powers and melee share vehicle hit detection with character attacks.
function hitVehicles(center, range, hits, h, maxDy, dir = null, minDot = -1) {
  let count = 0;
  for (const v of vehicles) {
    if (!isRoadVehicle(v) || v.exploded || hits?.has(v)) continue;
    const delta = v.group.position.clone().sub(center).setY(0), distance = delta.length();
    if (distance > range + v.radius || Math.abs(v.group.position.y + 0.8 - center.y) > maxDy) continue;
    if (dir && distance > 0.6 && delta.normalize().dot(dir) < minDot) continue;
    const byPlayer=!h.police&&h.fromPlayer!==false;hits?.add(v); damageVehiclePower(v, (Number(h.dmg) || 0)*(byPlayer?objectPowerScale(prog.level):1), center,byPlayer); if(byPlayer)roadLaw?.powerDamage(); count++;
  }
  // the Space Wing's patrol ships can be hit too (if you can reach one)
  { const sh = !h.police && h.fromPlayer !== false && typeof spaceWing !== "undefined" ? spaceWing?.shipNear(center, range + 7) : null; if (sh && !hits?.has(sh)) { hits?.add(sh); spaceWing.damage(sh, (Number(h.dmg) || 0) * objectPowerScale(prog.level), center); count++; } }
  return count;
}
function damageVehiclePower(v, damage, from, criminal = true) {
  if (!isRoadVehicle(v) || v.exploded || !Number.isFinite(damage) || damage <= 0) return;
  if (criminal) raiseWanted(v.kind === 'police' ? 120 : 60);
  if (criminal && v.kind === 'police') resistingUntil = performance.now() + 90000;   // attacking a police car is resisting
  v.health = Math.max(0, (v.health ?? 100) - damage);applyVehicleCondition(v);
  burst(at(v.group.position, 0.8), 8, [0xffcc66, 0x777777], 4, 0.1, 0.3, 8, 1);
  if (v.health === 0) explodeVehicle(v, criminal);
}
function explodeVehicle(v, criminal = true) {
  if (v.exploded) return;
  v.exploded = true; v.disabled = true; v.health = 0; v.speed = 0;
  const center = at(v.group.position, 0.8), radius = v.kind === 'bus' ? 8 : 6;
  if (v === driving) { stats.hp = Math.max(0, stats.hp - 35); noteHpLoss('Your vehicle exploded'); exitVehicle(true); }
  // Mark the wreck before applying blast damage so chain reactions run once.
  v.group.traverse(obj => {
    if (!obj.isMesh) return;
    const darken = material => { const m = material.clone(); m.color?.set(0x292727); m.emissive?.set(0); return m; };
    obj.material = Array.isArray(obj.material) ? obj.material.map(darken) : darken(obj.material);
  });
  fxSphere(center, 0xff7b24, radius, 0.45);
  burst(center, 45, [0xff8022, 0xffd166, 0x555555], 12, 0.2, 0.8, 9, 3);
  shake = Math.max(shake, 0.65);
  scorchMark(v.group.position, radius * 0.55);
  burnFor(center, 40, 1.4); // the wreck keeps burning for a while, then just sits there charred for good
  for (const e of enemies) {
    if (!e.alive || e.hidden) continue;
    const distance = e.root.position.distanceTo(center);
    if (distance >= radius) continue;
    applyHit(e, { dmg: 65 * (1 - distance / radius), from: center, kb: 15 * (1 - distance / radius), up: 4, stun: 1.5, heavy: true, police: !criminal });
  }
  if (v.passengers?.length) {
    for (const e of v.passengers) { e.hidden = false; e.root.visible = true; e.root.position.copy(v.group.position).add(new THREE.Vector3(v.radius + 1, 0, 0)); collide(e.root.position, e.radius); e.ped.state = 'panic'; e.ped.panicT = 10; applyHit(e, { dmg: 45, from: center, kb: 6, up: 2, stun: 2, police: !criminal }); }
    v.passengers = [];
  }
  if (!inCar && player.position.distanceTo(center) < radius) hurtPlayer(50 * (1 - player.position.distanceTo(center) / radius), center, 10, 'Caught in a vehicle explosion');
  for (const other of vehicles) {
    if (other === v || other.exploded || !isRoadVehicle(other)) continue;
    const distance = other.group.position.distanceTo(center);
    if (distance < radius) damageVehiclePower(other, 75 * (1 - distance / radius), center, criminal);
  }
  reactBystanders(center, false); // panic/record/call radius; raiseWanted(120) below already covers the crime
  if (criminal) raiseWanted(120);
  toast('Vehicle exploded! Keep clear of the blast.');
  setTimeout(() => dispatchTowTruck(v), 20000); // give it time to actually burn before towing it off
}
// A tow truck drives out from off-map, hooks the wreck, and hauls it away for good.
function dispatchTowTruck(v) { recovery?.dispatch(v); }   // a flatbed comes, winches the wreck on and carries it away (recovery.js)

// =====================================================================
// TAXI: wait at the rank, board it (you're a passenger, not the driver), then
// "Take me home" drives it to SPAWN on its own and drops you off. A basic,
// honest first version — not a full pick-any-destination service yet.
// =====================================================================
// Taxi service is provided in every city by city-services.js.

// Hit everything within r of center. Returns how many were hit.
function hitAround(center, r, hits, h, maxDy = 3) {
  breakLampsNear(center, r);
  if (charIdx === 2) {   // Water — any attack/skill near a fire puts it out
    for (const fire of activeFires.slice()) {
      if (distXZ(fire.pos, center) < r + 2.5) { fire.task.t = fire.task.dur; toast('You put out the fire.'); }
    }
  }
  let n = hitVehicles(center, r, hits, h, maxDy);
  for (const a of parkPets) {   // dogs/cats/horses weren't attackable at all before — now they are
    if (!a.alive || a.ridden) continue;
    if (distXZ(a.g.position, center) > r + (a.radius ?? 0.4) || Math.abs(a.g.position.y - center.y) > maxDy) continue;
    a.hp -= h.dmg ?? 0;
    burst(at(a.g.position, 0.5), 8, [0xffffff, 0x8a5a3a], 6, 0.1, 0.25, 6);
    if (a.hp <= 0 && a.alive) {
      a.alive = false; a.g.visible = false;
      if (a.mountInteract) { const idx = interactables.indexOf(a.mountInteract); if (idx >= 0) interactables.splice(idx, 1); }
      raiseWanted(40);
    }
  }
  for (const e of enemies) {
    if (!e.alive || e.hidden || hits?.has(e)) continue;
    if (distXZ(e.root.position, center) > r + e.radius || Math.abs(e.root.position.y - center.y) > maxDy) continue;
    applyHit(e, Object.assign({ from: center }, h));
    hits?.add(e);
    n++;
  }
  return n;
}
// Hit everything in front of origin within range.
function hitCone(origin, dir, range, minDot, hits, h, maxDy = 2.5) {
 for(let i=0;i<lampSpots.length;i++){const p=lampSpots[i],d=p.clone().sub(origin).setY(0);if(!lampBroken[i]&&Math.abs(p.y-origin.y)<=maxDy&&d.length()<range+.3&&(d.length()<.6||d.normalize().dot(dir)>=minDot))breakLamp(i);}
  let n = hitVehicles(origin, range, hits, h, maxDy, dir, minDot);
  for (const e of enemies) {
    if (!e.alive || e.hidden || hits?.has(e)) continue;
    const d = new THREE.Vector3(e.root.position.x - origin.x, 0, e.root.position.z - origin.z);
    const len = d.length();
    if (len > range + e.radius || Math.abs(e.root.position.y - origin.y) > maxDy) continue;
    if (len > 0.6 && d.normalize().dot(dir) < minDot) continue;
    applyHit(e, Object.assign({ from: origin }, h));
    hits?.add(e);
    n++;
  }
  return n;
}

// Skills aim where the camera looks, snapping onto an enemy if one is roughly in front.
function aimForward() {
  const f = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  let best = null, bestScore = 0.8;
  for (const e of enemies) {
    if (!e.alive || e.hidden) continue;
    const d = new THREE.Vector3(e.root.position.x - player.position.x, 0, e.root.position.z - player.position.z);
    const len = d.length();
    if (len > 12 || len < 0.01) continue;
    const dot = d.normalize().dot(f);
    if (dot > bestScore) { bestScore = dot; best = d; }
  }
  if (best) f.copy(best);
  player.rotation.y = Math.atan2(f.x, f.z);
  return f;
}
// M1 locks onto the closest enemy in reach.
// Punches and swings go where the camera is looking (where your mouse points on a laptop). Someone close and
// roughly in front of the camera pulls the swing onto them; nobody behind you or off to the side does.
function aimMelee() {
  const f = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  let best = null, bestScore = 0.7;
  for (const e of enemies) {
    if (!e.alive || e.hidden) continue;
    const dx = e.root.position.x - player.position.x, dz = e.root.position.z - player.position.z, d = Math.hypot(dx, dz);
    if (d > 4.5 || d < 0.01 || Math.abs(e.root.position.y - player.position.y) > 2) continue;
    const dot = (dx * f.x + dz * f.z) / d; if (dot > bestScore) { bestScore = dot; best = e; }
  }
  if (best) player.rotation.y = Math.atan2(best.root.position.x - player.position.x, best.root.position.z - player.position.z);
  else player.rotation.y = Math.atan2(f.x, f.z);
  return fwdOf(player);
}
// Where a shot goes: along the camera's line of sight (up and down too), from your hands to the point under the
// crosshair. Someone near that line pulls it onto them.
function aimShot(range) {
  const flat = aimForward(), cam = new THREE.Vector3(); camera.getWorldDirection(cam);
  const assisted = Math.abs(flat.x - (-Math.sin(yaw))) + Math.abs(flat.z - (-Math.cos(yaw))) > 1e-3;   // (aimForward found someone in front)
  if (assisted) return flat.normalize();
  const origin = at(player.position, 1.5), target = camera.position.clone().addScaledVector(cam, range);
  return target.sub(origin).normalize();
}

// riding as a passenger in something else's vehicle (bus, taxi, train, tram, lift, ship, flight)
function passengerNow() { return !!(motorcade?.rider || busRide || helipads?.flying || skyCity?.rider || navy?.rider || intercityRail?.rider || cityServices?.rider || spaceCentre?.rider || metro?.rider || transport?.rider); }
function canAct() { return !motorcade?.rider && !busRide && !helipads?.flying && !skyCity?.rider && !navy?.rider && !intercityRail?.rider && !cityServices?.rider && !spaceCentre?.rider && !metro?.rider && !transport?.rider && !swimming && !sitting && !action && !inCar && !riding && playerStun <= 0 && locked; }

// ---- M1: 4-hit combo, the last hit is a heavy knockback with an impact frame ----
function m1() {
  if (!canAct() || m1Cd > 0 || playerBlocking) return;
  if(adventureServices?.equipped){m1Cd=.35;adventureServices.attack();return;}
  const now = performance.now() / 1000;
  comboIdx = now - lastM1 < 0.9 ? (comboIdx + 1) % 4 : 0;
  lastM1 = now;
  const heavy = comboIdx === 3;
  if (heavy) m1Cd = 0.6;
  const f = aimMelee();
  const c = characters[charIdx];
  startAction({ name: 'm1', dur: heavy ? 0.42 : 0.26, pose: comboIdx % 2 ? 'punchL' : 'slash', update(dt, t, a) {
    if (t < 0.12) player.position.addScaledVector(f, 5 * dt);
    if (!a.hitDone && t >= 0.08) {
      a.hitDone = true;
      fxSwoosh(at(player.position, 1.3).addScaledVector(f, 0.9), f, heavy ? c.fx : 0xffffff, comboIdx % 2);
      hitCone(player.position, f, 2.7, 0.2, null, heavy
        ? { dmg: attackDmg() * 1.8, kb: 16, up: 5, stun: 1, heavy: true, impact: 0.6 }
        : { dmg: attackDmg(), kb: 1.5, stun: 0.55 });
    }
  } });
}

// ---- Dash ----
function inputDir() {
  const ix = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  const iz = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);
  const f = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const r = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const d = f.multiplyScalar(iz).add(r.multiplyScalar(ix));
  return d.lengthSq() ? d.normalize() : d;
}
function dash() {
  if (!canAct() || dashCd > 0) return;
  dashCd = 1.5;
  iFrames = 0.25;
  const d = inputDir();
  const dir = d.lengthSq() ? d : fwdOf(player);
  player.rotation.y = Math.atan2(dir.x, dir.z);
  startAction({ name: 'dash', dur: 0.2, pose: 'dash', update(dt) {
    player.position.addScaledVector(dir, 24 * dt);
    spawnParticle(at(player.position, 0.5 + Math.random() * 1.2), randUnit().multiplyScalar(1).addScaledVector(dir, -4), 0xffffff, 0.1, 0.3);
  } });
}

// New characters only have the basic M1/dash/block — the 4 elemental skills and
// the ultimate unlock progressively as you level up, instead of all being available
// from the very first second of a brand-new life.
const SKILL_UNLOCK_LEVEL = [2, 2, 3, 4];
const PSYCHIC_UNLOCK_LEVEL = 2;
const ULT_UNLOCK_LEVEL = 5;
// a character can set its own unlock levels (the Blood power does)
const skillLevel = (i, c = characters[charIdx]) => (c.unlock || SKILL_UNLOCK_LEVEL)[i];
const ultLevel = (c = characters[charIdx]) => c.ultLevel ?? ULT_UNLOCK_LEVEL;
function useSkill(i) {
  const c = characters[charIdx];
  if (c.unawakened) { toast("You haven't awakened a power yet."); return; }
  if (!canAct() || c.cds[i] > 0) return;
  if (prog.level < skillLevel(i, c)) { toast(`${c.skills[i].name} unlocks at level ${skillLevel(i, c)}`); return; }
  c.cds[i] = c.skills[i].cd;
  c.skills[i].run();
  if (charIdx === BLOOD_CHAR) shieldJob?.bloodUsed();
}
function useUlt() {
  const c = characters[charIdx];
  if (c.unawakened) { toast("You haven't awakened a power yet."); return; }
  if (!canAct()) return;
  if (prog.level < ultLevel(c)) { toast(`${c.ult.name} unlocks at level ${ultLevel(c)}`); return; }
  if (stats.ult < 100) { toast(`Ultimate not ready (${Math.floor(stats.ult)}%). Land hits to charge it.`); return; }
  stats.ult = 0;
  c.ult.run();
  if (charIdx === BLOOD_CHAR) shieldJob?.bloodUsed();
}

// ---- Projectiles ----
const projectiles = [];
function fireProjectile(o) {
  let m;
  if (o.mesh) m = o.mesh;
  else {
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.SphereGeometry(o.size, 12, 10), fxMat(0xffffff, 1)));
    m.add(new THREE.Mesh(new THREE.SphereGeometry(o.size * 1.8, 12, 10), fxMat(o.color, 0.6)));
  }
  m.position.copy(o.from);
  m.rotation.y = Math.atan2(o.dir.x, o.dir.z);
  scene.add(m);
  projectiles.push(Object.assign({ m, vel: o.dir.clone().multiplyScalar(o.speed), dist: 0, hits: new Set() }, o));
}
function explodeProjectile(pr) {
  const pos = pr.m.position.clone();
  fxSphere(pos, pr.color, pr.explode.r, 0.3);
  burst(pos, 22, [pr.color, 0xffd166, 0xffffff], 10, 0.18, 0.45, 6);
  hitAround(pos, pr.explode.r, null, Object.assign({ from: pos.clone().addScaledVector(pr.vel, -0.05) }, pr.explode), 2.5);
  shake = Math.max(shake, 0.15);
}
function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const pr = projectiles[i];
    const previousPosition = pr.m.position.clone();
    pr.m.position.addScaledVector(pr.vel, dt);
    pr.dist += pr.speed * dt;
    spawnParticle(pr.m.position, randUnit().multiplyScalar(1.2), pick([pr.color, 0xffffff]), (pr.size || 0.25) * 0.6, 0.3);
    let done = pr.dist > pr.range || insideCollider(pr.m.position) || pr.m.position.y < groundY(pr.m.position.x, pr.m.position.z);
    for (const e of enemies) {
      if (!e.alive || e.hidden || pr.hits.has(e)) continue;
      const c = at(e.root.position, e.height * 0.5);
      if (c.distanceTo(pr.m.position) > (pr.size || 0.4) + e.radius + 0.5) continue;
      if (pr.pierce) { pr.hits.add(e); applyHit(e, Object.assign({ from: pr.m.position.clone().addScaledVector(pr.vel, -0.1) }, pr.hit)); }
      else { done = true; break; }
    }
    { const sh = spaceWing?.shipNear(pr.m.position, 7); if (sh && !pr.hits.has(sh) && pr.hit && !pr.hit.police) { pr.hits.add(sh); spaceWing.damage(sh, Number(pr.hit.dmg) || 0, pr.m.position); if (!pr.pierce) done = true; } }   // a patrol ship in the way
    for (const v of vehicles) {
      if (done) break;
      if (!isRoadVehicle(v) || v.exploded || pr.hits.has(v)) continue;
      if (segmentDistance(v.group.position, previousPosition, pr.m.position) > v.radius + (pr.size || 0.4) || Math.abs(pr.m.position.y - v.group.position.y - 0.8) > 1.5) continue;
      pr.hits.add(v);
      if (pr.hit) damageVehiclePower(v, Number(pr.hit.dmg) || 0, pr.m.position);
      if (!pr.pierce) { pr.m.position.copy(v.group.position).y += 0.8; done = true; break; }
    }
    if (done) {
      if (pr.explode) explodeProjectile(pr);
      disposeObj(pr.m);
      projectiles.splice(i, 1);
    }
  }
}

// ---- Psychic Grip (R): lift targets with your mind, then hurl them. Scales with Mental. ----
const PSY = [0xb388ff, 0x7c4dff, 0xe1bee7, 0xffffff];
let psyCd = 0;
function psychicGrip(){if(!canAct())return;if(supportSkills?.equipped){supportSkills.use();return;}legacyPsychicGrip();}
function legacyPsychicGrip() {
  if (!canAct() || psyCd > 0) return;
  if (!specialUnlocked) { toast('Special slot is empty. Defeat 5 enemies, then claim your ability at the training-ground board.'); return; }
  const f = aimForward();
  const range = 9 + prog.men * 0.6, maxTargets = 2 + Math.floor(prog.men / 2);
  const grabbed = enemies.filter(e => {
    if (!e.alive || e.hidden) return false;
    const d = new THREE.Vector3(e.root.position.x - player.position.x, 0, e.root.position.z - player.position.z);
    const len = d.length();
    return len < range && (len < 1.5 || d.normalize().dot(f) > 0.35);
  }).sort((a, b) => distXZ(a.root.position, player.position) - distXZ(b.root.position, player.position)).slice(0, maxTargets);
  psyCd = psyCdMax();
  fxRing(player.position, 0xb388ff, 4, 0.4);
  hitVehicles(player.position, range, new Set(), { dmg: psyDmg() * 2 }, 3, f, 0.35);
  if (!grabbed.length) return;
  grabbed.forEach(e => { e.held = true; e.vel.set(0, 0, 0); e.glow = 0; if (e.ai) e.ai.state = 'idle'; });
  const side = new THREE.Vector3(f.z, 0, -f.x);
  startAction({ name: 'psy', dur: 1.25, pose: 'charge', superArmor: true, update(dt, t, a) {
    if (t < 0.95) {
      grabbed.forEach((e, i) => {
        if (!e.alive) { e.held = false; return; }
        const hold = at(player.position, 2.6 + Math.sin(t * 6 + i) * 0.25).addScaledVector(f, 4)
          .addScaledVector(side, (i - (grabbed.length - 1) / 2) * 1.6);
        e.root.position.lerp(hold, 1 - Math.exp(-6 * dt));
        e.root.rotation.y += dt * 2;
        e.stun = Math.max(e.stun, 0.5);
        if (Math.random() < 0.5) spawnParticle(at(e.root.position, Math.random() * 1.5).add(randUnit().multiplyScalar(0.8)), randUnit(), pick(PSY), 0.1, 0.4);
      });
      a.pose = t < 0.5 ? 'charge' : 'cast';
      return;
    }
    if (a.thrown) return;
    a.thrown = true;
    grabbed.forEach(e => {
      e.held = false;
      if (!e.alive) return;
      e.thrown = 1.2;
      applyHit(e, { dmg: psyDmg(), from: player.position, kb: 0, stun: 1.5, heavy: true, impact: 0.7, guardBreak: true });
      e.vel.copy(f).multiplyScalar(26 + prog.men);
      e.vel.y = 4;
      e.onGround = false;
    });
    burst(at(player.position, 1.4).addScaledVector(f, 1), 25, PSY, 10, 0.12, 0.4, 0);
  }, end() { grabbed.forEach(e => { e.held = false; }); } });
}

// ---- Shared big moves ----
function slamImpact(pos, color, r, dmg) {
  const n = hitAround(pos, r, null, { dmg, from: pos, kb: 14, up: 9, stun: 1.2, heavy: true, impact: 1, guardBreak: true }, 8);
  if (!n) shake = Math.max(shake, 0.5);
  fxRing(pos, color, r, 0.45);
  fxRing(pos, 0xffffff, r * 0.6, 0.3);
  fxPillar(pos, color, r * 0.35, 6, 0.4);
  fxCrater(pos, r * 0.6);
  burst(at(pos, 0.2), 30, [0x8a7d66, 0x6b6157, 0xb8a88a], 12, 0.25, 0.9, 25, 6);
  burst(at(pos, 0.5), 25, [color, 0xffffff], 14, 0.15, 0.4, 2);
}
function spawnTornado(pos, o) {
  const g = new THREE.Group();
  g.position.copy(pos);
  scene.add(g);
  const rings = [];
  for (let i = 0; i < 9; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry((0.5 + i * 0.32) * o.scale, 0.07 * o.scale, 6, 28, Math.PI * 1.6), fxMat(o.color, 0.55));
    r.rotation.x = Math.PI / 2;
    r.position.y = i * 0.75 * o.scale;
    g.add(r);
    rings.push(r);
  }
  let tick = 0;
  addTask({ dur: o.dur, update(dt, t) {
    rings.forEach((r, i) => { r.rotation.z += dt * (5 + i * 0.8); });
    g.scale.setScalar(Math.min(1, t * 4));
    if (Math.random() < 0.6) spawnParticle(at(pos, Math.random() * 6 * o.scale), randUnit().multiplyScalar(3), pick([o.color, 0xffffff]), 0.12, 0.5);
    for (const e of enemies) {
      if (!e.alive || e.hidden) continue;
      const d = distXZ(e.root.position, pos);
      if (d > o.pullR) continue;
      const k = 1 - Math.exp(-5 * dt);
      e.vel.x = lerp(e.vel.x, (pos.x - e.root.position.x) / Math.max(d, 0.1) * 7, k);
      e.vel.z = lerp(e.vel.z, (pos.z - e.root.position.z) / Math.max(d, 0.1) * 7, k);
      if (d < 2 * o.scale) { e.vel.y = Math.max(e.vel.y, 4); e.onGround = false; }
      e.stun = Math.max(e.stun, 0.3);
    }
    tick += dt;
    if (tick >= 0.25) { tick = 0; hitAround(pos, 2.5 * o.scale, null, { dmg: o.tickDmg, from: pos, kb: 0, stun: 0.4 }, 8); }
  }, end() {
    hitAround(pos, o.pullR * 0.6, null, { dmg: o.burstDmg, from: pos, kb: 14, up: 10, stun: 1, heavy: true, impact: o.burstImpact, guardBreak: true }, 10);
    fxRing(pos, o.color, o.pullR, 0.4);
    burst(at(pos, 2), 30, [o.color, 0xffffff], 16, 0.15, 0.5, 2);
    disposeObj(g);
  } });
}

// Cinematic: letterbox + close-up camera + world freeze, used by ultimates
let cine = null;
function startCinematic(dur, title, color) {
  cine = { t: 0, dur };
  letterbox(true);
  callout(title, color, true);
}

// ---- Blood (yours in Story Mode) ----
const BLOOD = [0xc8102e, 0x7a0a1a, 0xff3b4e, 0x3a0510];
function bloodCost(n) { if (stats.hp > n + 5) stats.hp -= n; }   // the power runs on your own blood, but never kills you
function bloodWhip() {
  const f = aimForward();
  bloodCost(2);
  startAction({ name: 'Blood Whip', dur: 0.45, pose: 'punchR', update(dt, t, a) {
    if (t < 0.12 || a.fired) return;
    a.fired = true;
    for (let d = 0.8; d < 5.5; d += 0.35) spawnParticle(at(player.position, 1.2).addScaledVector(f, d), randUnit().multiplyScalar(0.8), pick(BLOOD), 0.12, 0.3, -4);
    hitCone(player.position, f, 5.5, 0.55, a.hits, { dmg: S(10), kb: 6, up: 2, stun: 0.5 });
  } });
}
function bloodBlade() {
  const f = aimForward();
  bloodCost(3);
  startAction({ name: 'Blood Blade', dur: 0.5, pose: 'dash', update(dt, t, a) {
    if (t < 0.2) player.position.addScaledVector(f, 14 * dt);
    if (t < 0.18 || a.fired) return;
    a.fired = true;
    hitCone(player.position, f, 3.4, 0.25, a.hits, { dmg: S(16), kb: 9, up: 3, stun: 0.9, guardBreak: true });
    const spot = player.position.clone().addScaledVector(f, 1.6);
    fxRing(spot, 0xc8102e, 2.6, 0.3);
    burst(at(spot, 1), 24, BLOOD, 7, 0.14, 0.4, 6);
  } });
}
function bloodDrain() {
  startAction({ name: 'Life Drain', dur: 0.9, pose: 'charge', update(dt, t, a) {
    for (const e of enemies) {
      if (!e.alive || e.hidden || distXZ(e.root.position, player.position) > 5) continue;
      const v = player.position.clone().sub(e.root.position).setY(0).multiplyScalar(2.2);
      spawnParticle(at(e.root.position, 1), v, pick(BLOOD), 0.12, 0.45);
    }
    if (t < 0.6 || a.fired) return;
    a.fired = true;
    const n = hitAround(player.position, 5, a.hits, { dmg: S(8), kb: 1, stun: 0.6 });
    if (n) { stats.hp = Math.min(maxHp(), stats.hp + Math.min(20, n * 5)); toast(`Life Drain: +${Math.min(20, n * 5)} health`); }
    fxRing(player.position, 0xc8102e, 5, 0.4);
  } });
}
function bloodArmourCast() {
  bloodCost(4);
  bloodArmour = 6;
  fxRing(player.position, 0x7a0a1a, 2.2, 0.4);
  burst(at(player.position, 1), 30, BLOOD, 4, 0.14, 0.5, 2);
  toast('Blood Armour: half damage for 6 seconds');
}
function bloodUlt() {
  startCinematic(0.9, 'CRIMSON RAIN', 0xc8102e);
  startAction({ name: 'ult', dur: 2.6, pose: 'charge', superArmor: true, update(dt, t, a) {
    if (t < 0.9) return;
    const wave = Math.floor((t - 0.9) / 0.2);
    if (wave >= 8 || a['w' + wave]) return;
    a['w' + wave] = true;
    const pos = player.position.clone();
    for (let i = 0; i < 26; i++) {
      const p = pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 20, 9 + Math.random() * 3, (Math.random() - 0.5) * 20));
      spawnParticle(p, new THREE.Vector3(0, -30, 0), pick(BLOOD), 0.1, 0.4);
    }
    hitAround(pos, 10, null, { dmg: S(6), from: pos, kb: 1, stun: 0.25 }, 6);
  } });
}

// ---- Ember (Pyro) ----
const FIRE = [0xff5a1f, 0xffb02e, 0xff2a00, 0xffe08a];
function emberDash() {
  const f = aimForward();
  iFrames = 0.35;
  startAction({ name: 'Flame Dash', dur: 0.35, pose: 'dash', update(dt, t, a) {
    player.position.addScaledVector(f, 26 * dt);
    for (let i = 0; i < 3; i++) spawnParticle(at(player.position, 0.3 + Math.random() * 1.5), randUnit().multiplyScalar(2).addScaledVector(f, -4), pick(FIRE), 0.25, 0.5, -2);
    hitAround(player.position, 1.8, a.hits, { dmg: S(14), kb: 8, up: 5, stun: 0.8 });
  }, end() { fxRing(player.position, 0xff7a2f, 3, 0.35); } });
}
function emberUppercut() {
  const f = aimForward();
  startAction({ name: 'Rising Blaze', dur: 0.6, pose: 'uppercut', update(dt, t, a) {
    if (t < 0.12) { player.position.addScaledVector(f, 8 * dt); return; }
    if (a.fired) return;
    a.fired = true;
    vy = 10; onGround = false;
    hitCone(player.position, f, 3.2, 0.2, a.hits, { dmg: S(18), kb: 2, up: 16, stun: 1.5, heavy: true, impact: 0.8, guardBreak: true });
    const spot = player.position.clone().addScaledVector(f, 1.5);
    fxPillar(spot, 0xff6a00, 1.1, 9, 0.5);
    burst(at(spot, 0.5), 30, FIRE, 6, 0.25, 0.7, -6, 8);
  } });
}
function emberFireballs() {
  const f = aimForward();
  startAction({ name: 'Fireball Barrage', dur: 0.85, update(dt, t, a) {
    a.pose = Math.floor(t / 0.25) % 2 ? 'punchL' : 'punchR';
    [0.1, 0.35, 0.6].forEach((when, i) => {
      if (t < when || a['f' + i]) return;
      a['f' + i] = true;
      const dir = f.clone().applyAxisAngle(UP, (i - 1) * 0.1);
      fireProjectile({ from: at(player.position, 1.3).addScaledVector(dir, 0.8), dir, speed: 32, range: 30, color: 0xff5a1f, size: 0.35,
        explode: { r: 2.6, dmg: S(11), kb: 7, up: 4, stun: 0.7 } });
    });
  } });
}
function emberMeteor() {
  const f = aimForward();
  vy = 15; onGround = false;
  startAction({ name: 'Meteor Slam', dur: 2.0, pose: 'slam', update(dt, t, a) {
    for (let i = 0; i < (a.diving ? 5 : 2); i++) spawnParticle(at(player.position, Math.random() * 1.8), randUnit().multiplyScalar(1.5), pick(FIRE), 0.3, 0.5, -3);
    if (!a.diving) {
      player.position.addScaledVector(f, 7 * dt);
      if (t > 0.45) { a.diving = true; vy = -42; }
    } else {
      player.position.addScaledVector(f, 10 * dt);
      if (onGround) { a.done = true; slamImpact(player.position.clone(), 0xff5a1f, 6, S(30)); }
    }
  } });
}
function emberUlt() {
  startCinematic(1.1, 'INFERNO AWAKENING', 0xff5a1f);
  startAction({ name: 'ult', dur: 1.5, pose: 'charge', noGravity: true, superArmor: true, update(dt, t, a) {
    if (t < 1.1) {
      vy = 0;
      player.position.y = lerp(player.position.y, groundY(player.position.x, player.position.z) + 1.2, 1 - Math.exp(-3 * dt));
      for (let i = 0; i < 4; i++) {   // fire swirling inwards
        const off = randUnit().multiplyScalar(3);
        spawnParticle(at(player.position, 1).add(off), off.clone().multiplyScalar(-2.5), pick(FIRE), 0.2, 0.4);
      }
      return;
    }
    if (a.boom) return;
    a.boom = true;
    const pos = player.position.clone();
    pos.y = groundY(pos.x, pos.z);
    impactFrame(1.6);
    hitAround(pos, 12, null, { dmg: S(60), from: pos, kb: 22, up: 16, stun: 2, heavy: true, impact: 1.6, guardBreak: true }, 6);
    fxSphere(at(pos, 1), 0xff5a1f, 12, 0.6);
    fxPillar(pos, 0xffa040, 3.5, 40, 0.8);
    fxRing(pos, 0xff5a1f, 14, 0.6); fxRing(pos, 0xffffff, 9, 0.4);
    fxCrater(pos, 6);
    burst(at(pos, 1), 120, FIRE, 22, 0.3, 0.9, 4, 4);
    awaken = 10;
    toast('Awakened: +30% damage for 10 seconds');
  } });
}

// ---- Gale (Anemo) ----
const WIND = [0x9fffe6, 0xffffff, 0xcffff3];
function galeStep() {
  const f = aimForward();
  iFrames = 0.3;
  startAction({ name: 'Gale Step', dur: 0.3, pose: 'dash', update(dt, t, a) {
    player.position.addScaledVector(f, 32 * dt);
    for (let i = 0; i < 3; i++) spawnParticle(at(player.position, 0.3 + Math.random() * 1.5), randUnit().multiplyScalar(0.5).addScaledVector(f, -8), pick(WIND), 0.1, 0.35);
    hitAround(player.position, 1.8, a.hits, { dmg: S(10), kb: 3, up: 10, stun: 1.1 });
  }, end() { fxRing(player.position, 0xcffff3, 3, 0.35); } });
}
function galeCyclone() {
  const f = aimForward();
  const pos = player.position.clone().addScaledVector(f, 6);
  pos.y = groundY(pos.x, pos.z);
  startAction({ name: 'Cyclone', dur: 0.35, pose: 'cast' });
  spawnTornado(pos, { dur: 2.5, pullR: 7, scale: 1, tickDmg: S(4), burstDmg: S(12), burstImpact: 0.6, color: 0x9fffe6 });
}
function galeBlades() {
  const f = aimForward();
  startAction({ name: 'Wind Blades', dur: 0.4, pose: 'cast', update(dt, t, a) {
    if (a.fired || t < 0.1) return;
    a.fired = true;
    for (let i = -2; i <= 2; i++) {
      const dir = f.clone().applyAxisAngle(UP, i * 0.22);
      const g = new THREE.Group();
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.07, 6, 20, Math.PI), fxMat(0xbfffee, 0.9));
      arc.rotation.x = Math.PI / 2;
      g.add(arc);
      fireProjectile({ from: at(player.position, 1.2).addScaledVector(dir, 0.8), dir, speed: 28, range: 22, color: 0xbfffee, size: 0.3,
        pierce: true, mesh: g, hit: { dmg: S(9), kb: 6, up: 2, stun: 0.5 } });
    }
  } });
}
function galeSky() {
  const f = aimForward();
  vy = 18; onGround = false;
  hitAround(player.position, 4.5, null, { dmg: S(10), kb: 0, up: 18, stun: 2.2, guardBreak: true });
  fxRing(player.position, 0x9fffe6, 5, 0.4);
  startAction({ name: 'Sky Breaker', dur: 2.5, pose: 'slam', update(dt, t, a) {
    const ang = t * 20;
    spawnParticle(at(player.position, 1).add(new THREE.Vector3(Math.cos(ang) * 1.2, 0, Math.sin(ang) * 1.2)), new THREE.Vector3(0, -2, 0), pick(WIND), 0.12, 0.4);
    if (!a.diving && t > 0.6) { a.diving = true; vy = -45; }
    if (!a.diving) player.position.addScaledVector(f, 3 * dt);
    if (a.diving && onGround) { a.done = true; slamImpact(player.position.clone(), 0x9fffe6, 5.5, S(28)); }
  } });
}
function galeUlt() {
  startCinematic(1.1, 'TEMPEST SOVEREIGN', 0x9fffe6);
  startAction({ name: 'ult', dur: 1.3, pose: 'charge', noGravity: true, superArmor: true, update(dt, t, a) {
    if (t < 1.1) {
      vy = 0;
      player.position.y = lerp(player.position.y, groundY(player.position.x, player.position.z) + 1.5, 1 - Math.exp(-3 * dt));
      const ang = t * 25;
      for (let i = 0; i < 3; i++) spawnParticle(at(player.position, Math.random() * 2).add(new THREE.Vector3(Math.cos(ang + i * 2) * 2.5, 0, Math.sin(ang + i * 2) * 2.5)), new THREE.Vector3(0, 3, 0), pick(WIND), 0.15, 0.5);
      return;
    }
    if (a.boom) return;
    a.boom = true;
    const pos = player.position.clone();
    pos.y = groundY(pos.x, pos.z);
    impactFrame(1.3);
    fxRing(pos, 0x9fffe6, 16, 0.6);
    spawnTornado(pos, { dur: 3.5, pullR: 16, scale: 2.2, tickDmg: S(6), burstDmg: S(40), burstImpact: 1.5, color: 0x9fffe6 });
  } });
}

// ---- Water (Tide) ----
const WATER = [0x2a7ab8, 0x5fc9f3, 0xaee6ff, 0xffffff];
function tideDash() {
  const f = aimForward();
  iFrames = 0.35;
  startAction({ name: 'Tide Dash', dur: 0.35, pose: 'dash', update(dt, t, a) {
    player.position.addScaledVector(f, 27 * dt);
    for (let i = 0; i < 3; i++) spawnParticle(at(player.position, 0.3 + Math.random() * 1.5), randUnit().multiplyScalar(1.5).addScaledVector(f, -4), pick(WATER), 0.2, 0.5, -1);
    hitAround(player.position, 1.8, a.hits, { dmg: S(14), kb: 7, up: 3, stun: 0.9 });
  }, end() { fxRing(player.position, 0x5fc9f3, 3, 0.35); } });
}
function tideGeyser() {
  const f = aimForward();
  startAction({ name: 'Geyser Burst', dur: 0.6, pose: 'uppercut', update(dt, t, a) {
    if (t < 0.12) { player.position.addScaledVector(f, 8 * dt); return; }
    if (a.fired) return;
    a.fired = true;
    vy = 11; onGround = false;
    hitCone(player.position, f, 3.2, 0.2, a.hits, { dmg: S(18), kb: 2, up: 17, stun: 1.5, heavy: true, impact: 0.8, guardBreak: true });
    const spot = player.position.clone().addScaledVector(f, 1.5);
    fxPillar(spot, 0x2a7ab8, 1.1, 10, 0.5);
    burst(at(spot, 0.5), 30, WATER, 6, 0.25, 0.7, -5, 8);
  } });
}
function tideJets() {
  const f = aimForward();
  startAction({ name: 'Water Jet Barrage', dur: 0.85, update(dt, t, a) {
    a.pose = Math.floor(t / 0.25) % 2 ? 'punchL' : 'punchR';
    [0.1, 0.35, 0.6].forEach((when, i) => {
      if (t < when || a['f' + i]) return;
      a['f' + i] = true;
      const dir = f.clone().applyAxisAngle(UP, (i - 1) * 0.1);
      fireProjectile({ from: at(player.position, 1.3).addScaledVector(dir, 0.8), dir, speed: 34, range: 30, color: 0x5fc9f3, size: 0.3,
        explode: { r: 2.4, dmg: S(11), kb: 7, up: 3, stun: 0.7 } });
    });
  } });
}
function tideTsunami() {
  const f = aimForward();
  vy = 15; onGround = false;
  startAction({ name: 'Tsunami Slam', dur: 2.0, pose: 'slam', update(dt, t, a) {
    for (let i = 0; i < (a.diving ? 5 : 2); i++) spawnParticle(at(player.position, Math.random() * 1.8), randUnit().multiplyScalar(1.5), pick(WATER), 0.3, 0.5, -2);
    if (!a.diving) {
      player.position.addScaledVector(f, 7 * dt);
      if (t > 0.45) { a.diving = true; vy = -42; }
    } else {
      player.position.addScaledVector(f, 10 * dt);
      if (onGround) { a.done = true; slamImpact(player.position.clone(), 0x2a7ab8, 6, S(30)); }
    }
  } });
}
function tideUlt() {
  startCinematic(1.1, 'TIDAL SOVEREIGN', 0x2a7ab8);
  startAction({ name: 'ult', dur: 1.5, pose: 'charge', noGravity: true, superArmor: true, update(dt, t, a) {
    if (t < 1.1) {
      vy = 0;
      player.position.y = lerp(player.position.y, groundY(player.position.x, player.position.z) + 1.2, 1 - Math.exp(-3 * dt));
      for (let i = 0; i < 4; i++) {
        const off = randUnit().multiplyScalar(3);
        spawnParticle(at(player.position, 1).add(off), off.clone().multiplyScalar(-2.5), pick(WATER), 0.2, 0.4);
      }
      return;
    }
    if (a.boom) return;
    a.boom = true;
    const pos = player.position.clone();
    pos.y = groundY(pos.x, pos.z);
    impactFrame(1.6);
    hitAround(pos, 12, null, { dmg: S(60), from: pos, kb: 20, up: 12, stun: 2, heavy: true, impact: 1.6, guardBreak: true }, 6);
    fxSphere(at(pos, 1), 0x2a7ab8, 12, 0.6);
    fxPillar(pos, 0x5fc9f3, 3.5, 40, 0.8);
    fxRing(pos, 0x2a7ab8, 14, 0.6); fxRing(pos, 0xffffff, 9, 0.4);
  } });
}

// ---- Rock (Terra) ----
const ROCKC = [0x8a6a46, 0xb8a88a, 0x6b6157, 0xd8c9a8];
function terraCharge() {
  const f = aimForward();
  iFrames = 0.35;
  startAction({ name: 'Boulder Charge', dur: 0.35, pose: 'dash', update(dt, t, a) {
    player.position.addScaledVector(f, 24 * dt);
    for (let i = 0; i < 3; i++) spawnParticle(at(player.position, 0.3 + Math.random() * 1.5), randUnit().multiplyScalar(1.5).addScaledVector(f, -4), pick(ROCKC), 0.25, 0.5, -3);
    hitAround(player.position, 1.9, a.hits, { dmg: S(15), kb: 9, up: 2, stun: 1.0 });
  }, end() { fxRing(player.position, 0xb8a88a, 3, 0.35); } });
}
function terraFist() {
  const f = aimForward();
  startAction({ name: 'Stone Fist', dur: 0.6, pose: 'uppercut', update(dt, t, a) {
    if (t < 0.12) { player.position.addScaledVector(f, 8 * dt); return; }
    if (a.fired) return;
    a.fired = true;
    vy = 9; onGround = false;
    hitCone(player.position, f, 3.2, 0.2, a.hits, { dmg: S(19), kb: 4, up: 14, stun: 1.6, heavy: true, impact: 0.9, guardBreak: true });
    const spot = player.position.clone().addScaledVector(f, 1.5);
    fxPillar(spot, 0x6b6157, 1.1, 8, 0.5);
    burst(at(spot, 0.5), 30, ROCKC, 6, 0.25, 0.7, -6, 8);
  } });
}
function terraBarrage() {
  const f = aimForward();
  startAction({ name: 'Rock Barrage', dur: 0.85, update(dt, t, a) {
    a.pose = Math.floor(t / 0.25) % 2 ? 'punchL' : 'punchR';
    [0.1, 0.35, 0.6].forEach((when, i) => {
      if (t < when || a['f' + i]) return;
      a['f' + i] = true;
      const dir = f.clone().applyAxisAngle(UP, (i - 1) * 0.1);
      fireProjectile({ from: at(player.position, 1.3).addScaledVector(dir, 0.8), dir, speed: 28, range: 28, color: 0x8a6a46, size: 0.4,
        explode: { r: 2.6, dmg: S(12), kb: 8, up: 2, stun: 0.8 } });
    });
  } });
}
function terraPound() {
  const f = aimForward();
  vy = 14; onGround = false;
  startAction({ name: 'Ground Pound', dur: 2.0, pose: 'slam', update(dt, t, a) {
    for (let i = 0; i < (a.diving ? 5 : 2); i++) spawnParticle(at(player.position, Math.random() * 1.8), randUnit().multiplyScalar(1.5), pick(ROCKC), 0.3, 0.5, -3);
    if (!a.diving) {
      player.position.addScaledVector(f, 7 * dt);
      if (t > 0.45) { a.diving = true; vy = -44; }
    } else {
      player.position.addScaledVector(f, 9 * dt);
      if (onGround) { a.done = true; slamImpact(player.position.clone(), 0x8a6a46, 6.5, S(32)); }
    }
  } });
}
function terraUlt() {
  startCinematic(1.1, 'TERRA SOVEREIGN', 0x8a6a46);
  startAction({ name: 'ult', dur: 1.5, pose: 'charge', noGravity: true, superArmor: true, update(dt, t, a) {
    if (t < 1.1) {
      vy = 0;
      player.position.y = lerp(player.position.y, groundY(player.position.x, player.position.z) + 1.2, 1 - Math.exp(-3 * dt));
      for (let i = 0; i < 4; i++) {
        const off = randUnit().multiplyScalar(3);
        spawnParticle(at(player.position, 1).add(off), off.clone().multiplyScalar(-2.5), pick(ROCKC), 0.2, 0.4);
      }
      return;
    }
    if (a.boom) return;
    a.boom = true;
    const pos = player.position.clone();
    pos.y = groundY(pos.x, pos.z);
    impactFrame(1.6);
    hitAround(pos, 13, null, { dmg: S(62), from: pos, kb: 24, up: 10, stun: 2.2, heavy: true, impact: 1.6, guardBreak: true }, 6);
    fxSphere(at(pos, 1), 0x8a6a46, 12, 0.6);
    fxPillar(pos, 0xb8a88a, 3.5, 40, 0.8);
    fxRing(pos, 0x8a6a46, 14, 0.6); fxRing(pos, 0xffffff, 9, 0.4);
  } });
}

// =====================================================================
// DUNGEON GATES (appear on the roads; colour = danger compared to your level)
// =====================================================================
const RANK_NAMES = ['E', 'D', 'C', 'B', 'A', 'S'];
const RANK_MAX_LEVEL = [3, 6, 10, 15, 22, Infinity];
const rankOf = lvl => RANK_MAX_LEVEL.findIndex(m => lvl <= m);
const TIER = {
  red:   { color: 0xff3b3b, css: '#ff6b6b', label: 'DANGER', note: 'Far above your level. You can enter, but your chance of winning is extremely low.' },
  blue:  { color: 0x3b8bff, css: '#6aa8ff', label: 'RECOMMENDED', note: 'A good match for your level.' },
  green: { color: 0x3bff7a, css: '#5dff95', label: 'LOW TIER', note: 'Below your level. Easy, but small rewards.' },
};
function tierOf(level) { const d = level - prog.level; return d > 2 ? 'red' : d >= -2 ? 'blue' : 'green'; }
const THEMES = {
 poison:{label:"Poison Monsters",floor:0x485332,wall:0x25341c,light:0x98d644,fog:0x233214,skyTop:0x10200b,sigil:0x9bed37},
  demon: { label: 'Demons', floor: 0x6b3a3a, wall: 0x3a1f1f, light: 0xff6040, fog: 0x2a0606, skyTop: 0x0a0000, sigil: 0xff2a00 },
  angel: { label: 'Angels', floor: 0xe8e2d0, wall: 0xcfc6ad, light: 0xfff2c0, fog: 0xd9cfa8, skyTop: 0x8aa7c8, sigil: 0xffd84a },
  mixed: { label: 'Demons & Angels', floor: 0x5a4f6b, wall: 0x2e2838, light: 0xc9a0ff, fog: 0x1a1428, skyTop: 0x05030a, sigil: 0xb388ff },
};
const GATE_NAMES = {
  demon: ['Crimson Hollow', 'Abyssal Maw', 'Hellfire Rift', 'Brimstone Pit', 'Infernal Gate'],
  angel: ['Seraph Spire', 'Halo Sanctum', 'Gilded Heaven', 'Celestial Rift', 'Sanctum of Light'],
  mixed: ['Twilight Breach', 'Fallen Cathedral', 'Eclipse Rift'],
};
const wavesFor = g => g.finalBoss?1:2 + Math.ceil(g.stars / 2);

const swirlTex = makeTex(256, 256, g => {
  const grd = g.createRadialGradient(128, 128, 8, 128, 128, 128);
  grd.addColorStop(0, '#ffffff'); grd.addColorStop(0.35, 'rgba(255,255,255,.8)'); grd.addColorStop(1, 'rgba(255,255,255,.05)');
  g.fillStyle = grd; g.beginPath(); g.arc(128, 128, 128, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 7;
  for (let a = 0; a < 5; a++) {
    g.beginPath();
    for (let t = 0; t <= 1; t += 0.02) {
      const ang = a * Math.PI * 2 / 5 + t * 5, r = t * 122;
      const x = 128 + Math.cos(ang) * r, y = 128 + Math.sin(ang) * r;
      t === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
  }
});
swirlTex.center.set(0.5, 0.5);

function makeGateMesh(color) {
  const g = new THREE.Group();
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: color, emissiveIntensity: 2.5, roughness: 0.4 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.18, 10, 48), ringMat);
  ring.scale.y = 1.35; ring.position.y = 3.1;
  const discMat = new THREE.MeshBasicMaterial({ map: swirlTex, color, transparent: true, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(2.1, 40), discMat);
  disc.scale.y = 1.35; disc.position.y = 3.1;
  const beamMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false, side: THREE.DoubleSide, fog: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 80, 12, 1, true), beamMat);   // visible from far away
  beam.position.y = 40;
  const base = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.6, 40), fxMat(color, 0.6));
  base.rotation.x = -Math.PI / 2; base.position.y = 0.06;
  g.add(ring, disc, beam, base);
  scene.add(g);
  return { group: g, disc, ringMat, discMat, beamMat, base };
}
function setGateColor(gm, color) {
  gm.ringMat.emissive.set(color); gm.discMat.color.set(color); gm.beamMat.color.set(color); gm.base.material.color.set(color);
}

const gates = [];
let gateTimer = 60, tierCheck = 0, alertTimer, lastTip = '';
function randomRoadSpot() {
  for (let tries = 0; tries < 30; tries++) {
    const from = [-3 + Math.floor(Math.random() * 7), -3 + Math.floor(Math.random() * 7)];
    const to = nextNode(from, null);
    const A = nodePos(...from), B = nodePos(...to);
    const pos = A.clone().lerp(B, 0.5);
    if (gates.some(g => distXZ(g.pos, pos) < 30) || distXZ(pos, SPAWN) < 15) continue;
    return { pos, dir: B.sub(A).normalize() };
  }
  return null;
}
function district(p) {
  const ns = p.z < -50 ? 'north' : p.z > 50 ? 'south' : '', ew = p.x < -50 ? 'west' : p.x > 50 ? 'east' : '';
  return ns || ew ? `${ns}${ns && ew ? '-' : ''}${ew} district` : 'city centre';
}
function spawnGate(announce) {
  const spot = randomRoadSpot();
  if (!spot) return;
  const roll = Math.random(), pl = prog.level;
  const level = roll < 0.3 ? Math.max(1, pl - 3 - Math.floor(Math.random() * 3))
              : roll < 0.75 ? Math.max(1, pl - 1 + Math.floor(Math.random() * 4))
              : pl + 3 + Math.floor(Math.random() * 8);
  const rank = rankOf(level), theme = pick(['demon', 'demon', 'angel', 'angel', 'mixed']), tier = tierOf(level);
  const gm = makeGateMesh(TIER[tier].color);
  gm.group.position.copy(spot.pos);
  gm.group.rotation.y = Math.atan2(spot.dir.x, spot.dir.z);
  const gate = Object.assign(gm, { pos: spot.pos, level, rank, stars: rank + 1, theme, tier, name: pick(GATE_NAMES[theme]) });
  gm.disc.userData.gate = gate;
  gates.push(gate);
  const ordinary=gates.filter(g=>!g.poisonCity&&!g.capitalGate);if(ordinary.length>6)removeGate(ordinary[0]);
  if (announce) worldAlert(gate);
}
function removeGate(g) {
  const index=gates.indexOf(g);if(index<0)return;
  disposeObj(g.group);
  gates.splice(index, 1);
}
function worldAlert(g) {
  const el = $('alert');
  el.innerHTML = `<div class="atitle">⚠ WORLD ALERT</div>A <b style="color:${TIER[g.tier].css}">${RANK_NAMES[g.rank]}-Rank gate</b> ` +
    `"${g.name}" has opened in the ${district(g.pos)}!`;
  el.style.borderColor = TIER[g.tier].css;
  el.classList.add('show');
  clearTimeout(alertTimer);
  alertTimer = setTimeout(() => el.classList.remove('show'), 6000);
}
function gateInfoHtml(g) {
  const T = TIER[g.tier];
  return `<div class="gname" style="color:${T.css}">${g.name}</div>
    <div class="grank">${RANK_NAMES[g.rank]}-Rank <span style="color:#ffd166">${'★'.repeat(g.stars)}${'☆'.repeat(6 - g.stars)}</span></div>
    <div>Level ${g.level} · ${THEMES[g.theme].label} · ${wavesFor(g)} waves (boss at the end)</div>
    <div class="gtier" style="color:${T.css}">${T.label}</div><div class="gnote">${T.note}</div>
    <div class="ghint">Walk up to it and press E to enter</div>`;
}
const nearestGate = () => inCar ? null : gates.find(g => distXZ(g.pos, player.position) < 3.5);

let inspectedGate=null;
const gateRay = new THREE.Raycaster();
const SCREEN_CENTER = new THREE.Vector2(0, 0);
function updateGates(dt) {
  gateTimer -= dt;
  if (gateTimer <= 0) { gateTimer = 60; spawnGate(true); }   // a new gate every minute
  swirlTex.rotation += dt * 1.5;
  tierCheck -= dt;
  const now = performance.now();
  for (const g of gates) {
    if (tierCheck <= 0) { const t = tierOf(g.level); if (t !== g.tier) { g.tier = t; setGateColor(g, TIER[t].color); } }
    g.ringMat.emissiveIntensity = 2 + Math.sin(now / 300) * 0.8;
    if (distXZ(g.pos, player.position) < 70 && Math.random() < 0.5)
      spawnParticle(at(g.pos, 1 + Math.random() * 4).add(randUnit().multiplyScalar(2)), new THREE.Vector3(0, 1.5, 0), TIER[g.tier].color, 0.12, 0.8);
  }
  if (tierCheck <= 0) tierCheck = 1;

  // Look at a gate with the crosshair to see its details
  let shown = null;
  if (!dungeon && gates.length) {
    gateRay.setFromCamera(SCREEN_CENTER, camera);
    gateRay.far = 90;
    shown = gateRay.intersectObjects(gates.map(g => g.disc), false)[0]?.object.userData.gate;
  }
  inspectedGate=shown;
  const html = shown ? gateInfoHtml(shown) : '';
  if (html !== lastTip) { $('gateTip').innerHTML = html; $('gateTip').style.display = html ? 'block' : 'none'; lastTip = html; }
}
for (let i = 0; i < 3; i++) spawnGate(false);

// =====================================================================
// DUNGEON ARENA (built once far away at x = 2000; re-themed per gate)
// =====================================================================
const DUN = new THREE.Vector3(2000, 0, 0);
const stoneTex = makeTex(256, 256, g => {
  g.fillStyle = '#6a6a6a'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) {
    const s = 150 + Math.floor(rand() * 50);
    g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(x + 2, y + 2, 60, 60);
  }
  speckle(g, 256, 256, 3000, ['rgba(0,0,0,.12)', 'rgba(255,255,255,.08)']);
});
stoneTex.repeat.set(12, 12);
const dunFloorMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.9 });
const dunWallMat = new THREE.MeshStandardMaterial({ color: 0x3a1f1f, roughness: 0.95 });
const dunFloor = new THREE.Mesh(new THREE.BoxGeometry(72, 0.5, 72), dunFloorMat);
dunFloor.position.set(DUN.x, -0.25, DUN.z);
dunFloor.receiveShadow = true;
scene.add(dunFloor);
for (const [w, d, x, z] of [[72, 2, 0, -36], [72, 2, 0, 36], [2, 72, -36, 0], [2, 72, 36, 0]])
  camBlockers.push(box(w, 9, d, DUN.x + x, 4.5, DUN.z + z, dunWallMat));
const torchSpots = [];
const flameMat = new THREE.MeshBasicMaterial({ color: 0xff7a2f, toneMapped: false });
for (let i = 0; i < 8; i++) {
  const a = i / 8 * Math.PI * 2 + Math.PI / 8;
  const x = DUN.x + Math.cos(a) * 22, z = DUN.z + Math.sin(a) * 22;
  const pillar = mesh(new THREE.CylinderGeometry(1.1, 1.3, 9, 12), dunWallMat);
  pillar.position.set(x, 4.5, z);
  colliders.push({ minX: x - 1.1, maxX: x + 1.1, minZ: z - 1.1, maxZ: z + 1.1 });
  camBlockers.push(pillar);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.8, 8), flameMat);
  flame.position.set(x - Math.cos(a) * 1.4, 4.4, z - Math.sin(a) * 1.4);
  scene.add(flame);
  torchSpots.push(flame.position.clone());
}
const sigilMats = [fxMat(0xff2a00, 0.7), fxMat(0xff2a00, 0.5)];
[[6, 6.4], [9, 9.25]].forEach(([r1, r2], i) => {
  const s = new THREE.Mesh(new THREE.RingGeometry(r1, r2, 64), sigilMats[i]);
  s.rotation.x = -Math.PI / 2;
  s.position.set(DUN.x, 0.04, DUN.z - 4);
  scene.add(s);
});
const exitGate = makeGateMesh(0xffffff);
exitGate.group.position.set(DUN.x, 0, DUN.z + 31);
const nearExitPortal = () => dungeon && distXZ(player.position, exitGate.group.position) < 3.5;

function applyTheme(theme) {
  const th = THEMES[theme];
  dunFloorMat.color.set(th.floor);
  dunWallMat.color.set(th.wall);
  flameMat.color.set(th.light);
  for (const m of sigilMats) m.color.set(th.sigil);
  for (const l of lampLights) l.color.set(th.light);
}

// =====================================================================
// DUNGEON MONSTERS (demons, angels, and their bosses)
// =====================================================================
const MONSTERS = {
 // beasts beyond the dome (story.js): stronger the further out you go
 frostWolf:{name:'Frost Wolf',look:{outfit:0xd9e2ea,hair:0xf2f6f8,skin:0xc9d3dc,pants:0xa9b5bf,shoes:0x8a96a0},scale:.9,hp:70,dmg:8,speed:5,ai:'melee',xp:25},
 iceBear:{name:'Ice Bear',look:{outfit:0xf1f4f6,hair:0xffffff,skin:0xe6ecef,pants:0xd5dde2,shoes:0x9aa6ae},scale:1.6,hp:220,dmg:14,speed:3.6,ai:'melee',xp:60},
 snowStalker:{name:'Snow Stalker',look:{outfit:0x9fb3c4,hair:0x6d8394,skin:0xb7c8d6,pants:0x7f93a3,shoes:0x51626f},scale:1.3,hp:180,dmg:15,speed:4.6,ai:'melee',xp:80,horns:true},
 glacierWyrm:{name:'Glacier Wyrm',look:{outfit:0x7fd0f0,hair:0xbfefff,skin:0x9ad8ef,pants:0x5fb0d0,shoes:0x3f8fb0},scale:2.6,hp:900,dmg:20,speed:3.4,ai:'boss',xp:400,horns:true},
 toxicCrawler:{name:'Toxic Crawler',look:{outfit:0x466620,hair:0x141c0a,skin:0x8fb848,pants:0x293b13,shoes:0x17240d},scale:.8,hp:60,dmg:7,speed:3.5,ai:'melee',xp:20,shot:0x95de27,poison:true},
 venomStalker:{name:'Venom Stalker',look:{outfit:0x11201a,hair:0x050907,skin:0x344d27,pants:0x142019,shoes:0x0b100c},scale:1.4,hp:120,dmg:10,speed:4,ai:'ranged',xp:35,shot:0x92ed2a,poison:true},
 venomSovereign:{name:'Great Venom Sovereign',look:{outfit:0x111d14,hair:0x080d08,skin:0x578437,pants:0x13221a,shoes:0x08120a},scale:3,hp:1200,dmg:18,speed:3.4,ai:'boss',xp:500,shot:0x8fff21,poison:true,horns:true},
  imp:       { name: 'Imp', look: { outfit: 0x7b1010, hair: 0x220000, skin: 0xc0392b, pants: 0x3d0000, shoes: 0x1a0000 }, scale: 0.75, hp: 35, dmg: 5, speed: 5.2, ai: 'melee', horns: true, xp: 8 },
  demon:     { name: 'Demon', look: { outfit: 0x3b0b0b, hair: 0x111111, skin: 0x922b21, pants: 0x1b0a0a, shoes: 0x111111 }, scale: 1.15, hp: 90, dmg: 9, speed: 3.6, ai: 'melee', horns: true, xp: 15 },
  angel:     { name: 'Angel', look: { outfit: 0xf5f6fa, hair: 0xf9e79f, skin: 0xffe0c4, pants: 0xe8e8e8, shoes: 0xd4ac0d }, scale: 1, hp: 65, dmg: 8, speed: 3.2, ai: 'ranged', wings: 'feather', halo: true, fly: 1.4, xp: 15 },
  knight:    { name: 'Seraph Knight', look: { outfit: 0xd4ac0d, hair: 0xf5f6fa, skin: 0xffe0c4, pants: 0xb7950b, shoes: 0x7d6608 }, scale: 1.1, hp: 110, dmg: 10, speed: 3.4, ai: 'melee', wings: 'feather', halo: true, spear: true, xp: 18 },
  demonLord: { name: 'Demon Lord', look: { outfit: 0x1a0505, hair: 0x000000, skin: 0x7b241c, pants: 0x0d0303, shoes: 0x000000 }, scale: 1.9, hp: 650, dmg: 15, speed: 3.2, ai: 'boss', horns: true, wings: 'bat', xp: 120, shot: 0xff4020 },
  archangel: { name: 'Archangel', look: { outfit: 0xfdfefe, hair: 0xf7dc6f, skin: 0xffe0c4, pants: 0xf2f3f4, shoes: 0xd4ac0d }, scale: 1.8, hp: 600, dmg: 14, speed: 3, ai: 'boss', wings: 'feather', halo: true, fly: 1.2, xp: 120, shot: 0xffe08a },
};
const WAVE_TYPES = { poison:['toxicCrawler','venomStalker','toxicCrawler'], demon: ['imp', 'imp', 'demon'], angel: ['angel', 'knight', 'angel'], mixed: ['imp', 'demon', 'angel', 'knight'] };

function makeMonster(type, level, pos) {
  const m = MONSTERS[type];
  const h = makeHumanoid({ ...m.look, handScale: m.ai === 'ranged' ? 1 : 1.5, real: false });   // monsters aren't people
  h.rig.scale.setScalar(0.9 * m.scale);
  const wings = [];
  if (m.horns) for (const s of [-1, 1]) {
    const horn = mesh(new THREE.ConeGeometry(0.06, 0.28, 8), 0xe8dcc0, h.rig);
    horn.position.set(s * 0.13, 2.1, 0.03);
    horn.rotation.z = -s * 0.5;
  }
  if (m.wings) for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * 0.12, 1.5, -0.22);
    pivot.userData.side = s;
    h.rig.add(pivot);
    const w = mesh(new THREE.BoxGeometry(1.2, 0.9, 0.04), m.wings === 'bat' ? 0x2c0b0b : 0xfdfefe, pivot);
    w.position.set(s * 0.6, 0.15, 0);
    w.rotation.z = s * 0.25;
    wings.push(pivot);
  }
  if (m.halo) {
    const halo = mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 24), new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xffd700, emissiveIntensity: 2 }), h.rig);
    halo.position.set(0, 2.3, -0.02);
    halo.rotation.x = Math.PI / 2;
  }
  if (m.spear) {
    const spear = mesh(new THREE.BoxGeometry(0.05, 0.05, 2.0), 0xd5d8dc, h.armR.pivot);
    spear.position.copy(h.armR.end.position);
    spear.position.z = 0.5;
  }
  h.root.position.copy(pos);
  h.root.position.y = groundY(pos.x, pos.z) + (m.fly || 0);
  h.root.rotation.y = Math.atan2(player.position.x - pos.x, player.position.z - pos.z);
  return makeEnemy({ kind: 'monster', mdef: m, type, level, labelName: `Lv ${level} ${m.name}`, h, root: h.root,
    radius: 0.45 * m.scale, height: 2 * m.scale, maxHp: Math.round(m.hp * (1 + 0.3 * (level - 1))), dmg: m.dmg * (1 + 0.12 * (level - 1)),
    flashMats: h.flashMats, fly: m.fly || 0, wings, superArmor: m.ai === 'boss', seed: Math.random() * 10,
    ai: { state: 'idle', t: 0, cd: 1 + Math.random(), special: 3, strafe: pick([-1, 1]), combo: 0, hitDone: false, fired: false } });
}

// Enemy projectiles (angel light orbs, boss volleys)
const enemyShots = [];
function enemyShoot(from, dir, speed, dmg, color) {
  const m = new THREE.Group();
  m.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), fxMat(0xffffff)));
  m.add(new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), fxMat(color, 0.6)));
  m.position.copy(from);
  scene.add(m);
  enemyShots.push({ m, vel: dir.clone().normalize().multiplyScalar(speed), dmg, color, life: 3 });
}
function monsterEnvironmentDamage(position,damage,range=3,criminal=false){
 for(const v of vehicles){if(v.disabled||Math.abs(v.group.position.y-position.y)>4||distXZ(v.group.position,position)>range+(v.radius||2))continue;if(isRoadVehicle(v))damageVehiclePower(v,damage,position,criminal);else{v.health=Math.max(0,(v.health??100)-damage);if(v.health===0){if(v.kind==='plane')crashPlane(v);else{v.disabled=true;v.speed=0;v.group.rotation.z=.8;}}}}
 for(const b of buildings){if(!b.alive)continue;const dx=Math.max(0,Math.abs(position.x-b.x)-b.w/2),dz=Math.max(0,Math.abs(position.z-b.z)-b.d/2);if(Math.hypot(dx,dz)>range||position.y>b.top+2)continue;b.integrity=Math.max(0,(b.integrity??250)-damage);if(b.integrity===0)collapseBuilding(b,criminal);}
}
function updateEnemyShots(dt) {
  for (let i = enemyShots.length - 1; i >= 0; i--) {
    const s = enemyShots[i];
    s.life -= dt;
    s.m.position.addScaledVector(s.vel, dt);
    if (Math.random() < 0.5) spawnParticle(s.m.position, randUnit(), s.color, 0.1, 0.3);
    const environmentHit=vehicles.some(v=>!v.disabled&&Math.abs(v.group.position.y-s.m.position.y)<3&&distXZ(v.group.position,s.m.position)<(v.radius||2)+.5)||insideCollider(s.m.position);if(environmentHit)monsterEnvironmentDamage(s.m.position,s.dmg,2);
    const hitPlayer = !inCar && s.m.position.distanceTo(at(player.position, 1.1)) < 0.9;
    if (hitPlayer) hurtPlayer(s.dmg, s.m.position, 5, 'Hit by a monster attack');
    if (environmentHit || hitPlayer || s.life <= 0 || insideCollider(s.m.position) || s.m.position.y < 0) { disposeObj(s.m); enemyShots.splice(i, 1); }
  }
}

// A warning circle on the ground; onDone fires when it fills up
function telegraph(pos, r, dur, color, onDone) {
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.94, r, 48), fxMat(color, 0.9, false));
  const fill = new THREE.Mesh(new THREE.CircleGeometry(r, 48), fxMat(color, 0.25, false));
  for (const m of [ring, fill]) { m.rotation.x = -Math.PI / 2; m.position.set(pos.x, pos.y + 0.06, pos.z); scene.add(m); }
  addTask({ dur, update: (dt, t) => fill.scale.setScalar(Math.max(0.01, t / dur)), end: () => { disposeObj(ring); disposeObj(fill); onDone(); } });
}

function bossSpecial(e) {
  const ai = e.ai, p = e.root.position;
  ai.state = Math.random() < 0.5 ? 'aoe' : 'volley';
  ai.t = 0; ai.fired = false;
  if (ai.state !== 'aoe') return;
  if(e.mdef.poison){const c=player.position.clone();telegraph(c,6,1.2,0x92ed2a,()=>{if(!e.alive||!dungeon)return;fxRing(c,0x92ed2a,6,.8);monsterEnvironmentDamage(c,e.dmg*1.5,6);if(distXZ(player.position,c)<6)hurtPlayer(e.dmg*1.5,c,5,'Monster poison');});return;}
  if (e.type === 'archangel') {   // pillars of light around you
    for (let i = 0; i < 4; i++) {
      const c = player.position.clone().add(i ? new THREE.Vector3((Math.random() - 0.5) * 8, 0, (Math.random() - 0.5) * 8) : new THREE.Vector3());
      c.y = groundY(c.x, c.z);
      telegraph(c, 2.4, 1.2, 0xffe08a, () => {
        if (!dungeon || !e.alive) return;
        fxPillar(c, 0xfff2c0, 2.2, 20, 0.5);
        burst(at(c, 0.5), 15, [0xffe08a, 0xffffff], 8, 0.15, 0.5, 2);
        if (distXZ(player.position, c) < 2.4) hurtPlayer(e.dmg * 1.6, c, 8, 'Hit by a monster attack');
      });
    }
  } else {                        // demon lord ground slam
    const c = p.clone();
    c.y = groundY(c.x, c.z);
    telegraph(c, 7, 1.1, 0xff3030, () => {
      if (!dungeon || !e.alive) return;
      monsterEnvironmentDamage(c,e.dmg*2,8);
      fxRing(c, 0xff4020, 8, 0.45);
      fxCrater(c, 4);
      burst(at(c, 0.3), 40, [0xff4020, 0x8a7d66, 0xffb02e], 14, 0.25, 0.8, 20, 6);
      shake = Math.max(shake, 0.6);
      if (distXZ(player.position, c) < 7 && player.position.y - c.y < 2.5) hurtPlayer(e.dmg * 2, c, 20, 'Hit by a monster attack');
    });
  }
}

function updateMonster(e, dt) {
 if(e.caveHome&&distXZ(player.position,e.caveHome)>42){if(distXZ(e.root.position,e.caveHome)>2)walkTowards(e,e.caveHome,2,dt);animateHumanoid(e.h,null,false,false,true,dt);return;}
  if(e.npcRaid||e.mauling)return;   // (mauling: on someone else, shield-job.js moves it)
  if(e.controlledByPlayer||supportSkills?.invisible){animateHumanoid(e.h,null,false,false,true,dt);return;}
  const m = e.mdef, ai = e.ai, p = e.root.position, now = performance.now() / 1000;
  for (const w of e.wings) w.rotation.y = w.userData.side * (0.5 + Math.sin(now * 8 + e.seed) * 0.35);
  ai.cd -= dt; ai.special -= dt;
  if (e.stun > 0 && !e.superArmor) { ai.state = 'idle'; e.glow = 0; animateHumanoid(e.h, 'stunned', false, false, e.onGround, dt); return; }
  const dist = distXZ(p, player.position), reach = 1.5 + 0.6 * m.scale;
  let pose = null, moving = false;
  if (m.ai !== 'boss' && ai.state === 'idle') {
    const prey = nearestPetPrey(p, dist, 16);
    if (prey) {
      let mv = false;
      attackPet(e, prey, e.dmg, m.speed, dt, (target, sp) => { mv = walkTowards(e, target, sp, dt); });
      if (!mv) faceTowards(e, prey.g.position, 8 * dt);
      animateHumanoid(e.h, e.petBiteCd > 0.8 ? 'punchR' : null, mv, false, e.onGround, dt);
      return;
    }
  }
  ai.t += dt;

  if (m.ai === 'ranged') {   // angels keep their distance and throw light
    if (ai.state === 'cast') {
      pose = 'cast';
      e.glow = ai.t / 0.6;
      if (ai.t >= 0.6) {
        const from = at(p, 1.5 * m.scale);
        enemyShoot(from, at(player.position, 1.1).sub(from), 18, e.dmg, 0xffe08a);
        ai.state = 'idle'; ai.cd = 2 + Math.random(); e.glow = 0;
      }
    } else {
      const away = new THREE.Vector3(p.x - player.position.x, 0, p.z - player.position.z).normalize();
      if (dist < 7) moving = walkTowards(e, p.clone().addScaledVector(away, 3), m.speed, dt);
      else if (dist > 13) moving = walkTowards(e, player.position, m.speed, dt);
      else {
        if (Math.random() < 0.01) ai.strafe *= -1;
        moving = walkTowards(e, p.clone().add(new THREE.Vector3(away.z, 0, -away.x).multiplyScalar(2 * ai.strafe)), m.speed * 0.7, dt);
      }
      if (ai.cd <= 0 && dist < 24) { ai.state = 'cast'; ai.t = 0; }
    }
    faceTowards(e, player.position, 10 * dt);
  } else {
    switch (ai.state) {
      case 'idle':
        if (m.ai === 'boss' && ai.special <= 0) { ai.special = 5 + Math.random() * 3; bossSpecial(e); break; }
        if (dist > reach) moving = walkTowards(e, player.position, m.speed, dt);
        else if (ai.cd <= 0) { ai.state = 'windup'; ai.t = 0; ai.combo = 0; }
        if (!moving) faceTowards(e, player.position, 8 * dt);
        break;
      case 'windup':   // red/gold glow = punch incoming
        pose = 'windup';
        e.glow = ai.t / 0.45;
        faceTowards(e, player.position, 6 * dt);
        if (ai.t >= 0.45) { ai.state = 'punch'; ai.t = 0; ai.hitDone = false; e.glow = 0; }
        break;
      case 'punch': {
        pose = ai.combo % 2 ? 'punchL' : 'punchR';
        const f = fwdOf(e.root);
        if (ai.t < 0.1) { p.addScaledVector(f, 4 * dt); collide(p, e.radius); }
        if (!ai.hitDone && ai.t >= 0.07) {
          ai.hitDone = true;
          const to = new THREE.Vector3(player.position.x - p.x, 0, player.position.z - p.z);
          if (to.length() < reach + 0.8 && to.normalize().dot(f) > 0.2 && Math.abs(player.position.y - p.y) < 2) hurtPlayer(e.dmg, p, m.ai === 'boss' ? 12 : 5, 'Attacked by a monster');
          fxSwoosh(at(p, 1.3 * m.scale).addScaledVector(f, 0.8 * m.scale), f, m.horns ? 0xff4020 : 0xffe08a, ai.combo % 2);
        }
        if (ai.t >= 0.3) {
          ai.combo++;
          if (ai.combo < (m.ai === 'boss' ? 3 : 2)) { ai.t = 0; ai.hitDone = false; }
          else { ai.state = 'recover'; ai.t = 0; }
        }
        break;
      }
      case 'recover':
        if (ai.t > 0.6) { ai.state = 'idle'; ai.t = 0; ai.cd = (m.ai === 'boss' ? 0.5 : 0.8) + Math.random() * 0.8; }
        break;
      case 'aoe':
        pose = e.type === 'archangel' ? 'charge' : 'slam';
        if (ai.t > 1.3) { ai.state = 'idle'; ai.t = 0; }
        break;
      case 'volley':
        pose = 'cast';
        faceTowards(e, player.position, 6 * dt);
        if (!ai.fired && ai.t > 0.5) {
          ai.fired = true;
          const from = at(p, 1.6 * m.scale), base = at(player.position, 1.1).sub(from);
          for (let i = -3; i <= 3; i++) enemyShoot(from, base.clone().applyAxisAngle(UP, i * 0.16), 16, e.dmg * 0.8, m.shot);
        }
        if (ai.t > 0.9) { ai.state = 'idle'; ai.t = 0; }
        break;
    }
  }
  animateHumanoid(e.h, pose, moving, false, true, dt);
  if (m.fly) e.h.rig.position.y = Math.sin(now * 2 + e.seed) * 0.15;
}

function removeEnemy(e) {
  disposeObj(e.root);
  e.label?.el.remove();
  const i = enemies.indexOf(e);
  if (i >= 0) enemies.splice(i, 1);
}

// =====================================================================
// DUNGEON RUN (waves -> boss -> rewards -> exit portal)
// =====================================================================
let dungeon = null;
function enterDungeon(gate) {
  system?.note('dungeon','entered a dungeon gate');
  if (gate.tier === 'red') toast('Warning: this gate is far above your level. Survival chance is extremely low.');
  action = null;
  $('fade').style.opacity = 1;
  setTimeout(() => {
    dungeon = { gate, wave: 0, waves: wavesFor(gate), mobs: [], cleared: false, nextT: 2, boss: null, returnPos: player.position.clone(),entryLevel:prog.level };
    if(!gate.persistent)removeGate(gate);
    wanted = 0;
    applyTheme(gate.theme);
    setGateColor(exitGate, 0xffffff);
    player.position.set(DUN.x, 0, DUN.z + 27);
    player.rotation.y = Math.PI;
    yaw = 0; vy = 0; pvel.set(0, 0, 0);
    lampTimer = 0;
    $('fade').style.opacity = 0;
    callout(gate.name.toUpperCase(), TIER[gate.tier].color, true);
  }, 650);
}
function spawnWave() {
  const d = dungeon, g = d.gate, th = THEMES[g.theme];
  d.wave++;
  const isBoss = d.wave === d.waves;
  const count = Math.min(9, 2 + Math.floor(g.stars / 2) + d.wave);
  const list = [];
  for (let i = 0; i < (isBoss ? Math.ceil(count / 2) : count); i++) list.push(pick(WAVE_TYPES[g.theme]));
  if(g.finalBoss)list.length=0;
  if (isBoss) list.unshift(g.theme==='poison'?'venomSovereign':g.theme === 'demon' ? 'demonLord' : g.theme === 'angel' ? 'archangel' : pick(['demonLord', 'archangel']));
  list.forEach((type, i) => {
    const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 12;
    const pos = isBoss && i === 0 ? new THREE.Vector3(DUN.x, 0, DUN.z - 12)
      : new THREE.Vector3(DUN.x + Math.cos(a) * r, 0, DUN.z - 4 + Math.sin(a) * r * 0.7);
    const e = makeMonster(type, g.level + (isBoss && i === 0 && !g.finalBoss ? 2 : 0), pos);
    e.stun = 0.8;   // short delay before they attack
    d.mobs.push(e);
    if (isBoss && i === 0) d.boss = e;
    fxPillar(pos, th.sigil, 1.2, 8, 0.6);
    fxRing(pos, th.sigil, 3, 0.5);
  });
  callout(isBoss ? `FINAL WAVE: ${MONSTERS[list[0]].name.toUpperCase()}` : `WAVE ${d.wave} / ${d.waves}`, th.sigil, true);
}
function clearDungeon() {
  const d = dungeon, g = d.gate;
  if(d.cleared)return;
  d.cleared = true;supportCounters.dungeons++;persistSupportProgress();
  const rewardMultiplier=d.secretBonus?20:1;
  const gold = Math.round(40 * g.stars * (1 + g.level * 0.2))*rewardMultiplier;
  const xp = Math.round(60 * g.stars * (1 + g.level * 0.15))*rewardMultiplier;
  stats.gold += gold;
  gainXp(xp);
  callout('DUNGEON CLEARED', 0xffd166, true);
  toast(`+${gold} gold, +${xp} XP. Walk to the portal and press E to leave.`);
  setGateColor(exitGate, 0xffd166);
}
function leaveDungeon() {
  const d = dungeon;
  if (!d) return;
  for (const m of d.mobs) removeEnemy(m);
  for (const s of enemyShots) disposeObj(s.m);
  enemyShots.length = 0;
  dungeon = null;
  $('bossbar').style.display = 'none';
  for (const l of lampLights) l.color.set(0xfff0d8);
  player.position.copy(d.returnPos);
  player.position.y = groundY(player.position.x, player.position.z);
  vy = 0;
  lampTimer = 0;
}
function leaveDungeonFade() {
  const won = dungeon.cleared;
  $('fade').style.opacity = 1;
  setTimeout(() => { leaveDungeon(); $('fade').style.opacity = 0; if (!won) toast('You escaped the dungeon.'); }, 600);
}
function updateDungeon(dt) {
  const bb = $('bossbar');
  if (!dungeon) return;
  const d = dungeon;
  exitGate.ringMat.emissiveIntensity = d.cleared ? 3 + Math.sin(performance.now() / 200) : 1.2;
  if (!d.cleared && d.mobs.every(m => !m.alive)) {
    d.nextT -= dt;
    if (d.nextT <= 0) {
      if (d.wave < d.waves) { spawnWave(); d.nextT = 2.5; }
      else clearDungeon();
    }
  }
  if (d.boss && d.boss.alive) {
    bb.style.display = 'block';
    bb.querySelector('.bname').textContent = `Lv ${d.boss.level} ${d.boss.mdef.name}`;
    bb.querySelector('.bfill').style.width = clamp(d.boss.hp / d.boss.maxHp * 100, 0, 100) + '%';
  } else bb.style.display = 'none';
}

// =====================================================================
// HOME ACTIONS
// =====================================================================
function switchChar() {
  if(onlinePlayReady&&hosting.room){toast('Your online class is permanent for this account.');return;}
  if (!canAct()) return;
  if (unlockedCharIndices.length < 2) { toast('You have only one power.'); return; }
  const pos = unlockedCharIndices.indexOf(charIdx);
  charIdx = unlockedCharIndices[(pos + 1) % unlockedCharIndices.length];
  const c = characters[charIdx];
  P.mats.outfit.color.set(c.color);
  P.mats.hair.color.set(c.hair);
  fxRing(player.position, c.fx, 2.5, 0.35);
  burst(at(player.position, 1), 20, [c.fx, 0xffffff], 6, 0.12, 0.4, 0);
  buildHotbar();
  toast('Switched to ' + c.name);
}
function sleep() {
  $('fade').style.opacity = 1;
  setTimeout(() => {
    stats.energy = 100;
    stats.hp = Math.min(maxHp(), stats.hp + 30);
    stats.hunger = Math.max(0, stats.hunger - 15);
    dayTime = (dayTime + 0.3) % 1;
    reconstructionDays += 0.3;
    $('fade').style.opacity = 0;
    toast('You slept. Energy restored.');
  }, 700);
}
// Sleeping rough: with the flat padlocked for rent and no gold for the inn or a hotel, a bench
// was the only bed left, and there was none: energy could only fall, and without energy you can't
// work to pay the rent. Anyone can doze on a public bench, as in real life, but it is a poor
// night: you wake stiff, hungrier and grubbier, only part rested and no healthier. A bed is better.
const ROUGH_SLEEP_ENERGY = 60;
function sleepRough() {
  $('fade').style.opacity = 1;
  setTimeout(() => {
    stats.energy = Math.max(stats.energy, ROUGH_SLEEP_ENERGY);
    stats.hunger = Math.max(0, stats.hunger - 20);
    stats.clean = Math.max(0, (stats.clean ?? 60) - 15);
    dayTime = (dayTime + 0.3) % 1;
    reconstructionDays += 0.3;
    $('fade').style.opacity = 0;
    toast(`You dozed on the bench. Stiff and cold, but energy is back to ${Math.round(stats.energy)}. A bed would do better.`);
  }, 700);
}
const roughSleepSeat = seat => !!seat && !isToilet(seat) && /bench/i.test(seat.label || '') && !/wait/i.test(seat.label || '') && !inCivicInterior && !interiors.active;
function eat() {
  stats.hunger = 100;
  toast('You ate a snack. Hunger restored.');
}
// The closest thing in reach wins (not whichever was added to the world first), so two
// counters, an NPC and a door side by side each get picked when you stand at them.
// (it.last: something you can do anywhere, like making camp, so it is only offered when nothing else is in reach)
// You reach a thing, not through a wall to it (reach.js).
const wallInReach = (p, q) => wallBetween(p, q, collidersAround);
const nearestInteractable = () => { let best = null, bd = Infinity; for (const it of interactables) { const real = distXZ(player.position, it.pos), d = real + (it.last ? 1000 : 0); if (real < it.r && d < bd && Math.abs(player.position.y - it.pos.y) < 2 && usableFromHere(it) && !wallInReach(player.position, it.pos)) { bd = d; best = it; } } return best; };
function nearestVehicle() {
  let best = null, bd = 3.6;
  for (const v of vehicles) {
    if (v.crashed || v.disabled || (v.noSteal && !v.stealable) || v.stolenBy === 'gone') continue;
    const d = distXZ(player.position, v.group.position) - (v.kind === 'bus' ? 2.5 : v.kind === 'boat' ? 1.5 : v.kind === 'plane' ? 3 : v.kind === 'mech' ? 2.4 : v.kind === 'tank' ? 1.6 : 0);
    if (d < bd) { bd = d; best = v; }
  }
  for (const v of workMachines) {
    if (v.stolen || !inScene(v.group)) continue;
    const d = distXZ(player.position, v.group.getWorldPosition(_machinePos)) - (v.radius - 1.2);
    if (d < bd && Math.abs(player.position.y - _machinePos.y) < 3) { bd = d; best = v; }
  }
  return best;
}
const _machinePos = new THREE.Vector3();
// Riding the town buses as a passenger: board at a stop, pay the fare, get off at any later stop.
let busRide = null;
// FARES: public transport costs money, like anywhere. You pay with the cash you carry, or by card from your bank account
// when your pocket's short. Bus 2 · tram 2 · local train 3 · subway 3 · intercity train 10 · regional flight 40 ·
// taxis by the distance (city-services.js).
const FARES = { bus: 2, tram: 2, train: 3, subway: 3, intercity: 10, flight: 40 };
function payFare(n, what = 'Fare', quiet = false) {   // (quiet: the caller says what happened; only paying by card is mentioned)
  const cash = Math.max(0, Math.floor(stats.gold)), M = society?.state?.money?.player, bank = Math.floor(M?.savings || 0);
  if (cash >= n) { stats.gold -= n; if (!quiet) toast(`🎫 ${what}: ${n} gold, paid in cash.`); return true; }
  if (cash + bank >= n) { const card = n - cash; stats.gold -= cash; M.savings -= card; toast(`💳 ${what}: ${n} gold${cash ? ` (${cash} cash, ${card} by card)` : ', paid by card'}.`); return true; }
  if (!quiet) toast(`🎫 ${what} is ${n} gold, and you haven't got it (${cash} cash${M ? `, ${bank} in the bank` : ''}).`); return false;
}
function boardBus(v) {
  if (!canAct()) return;
  if (!payFare(FARES.bus, 'Bus fare')) return;
  busRide = { v, t: 0 }; action = null; vy = 0; pvel.set(0, 0, 0);
  toast('You take a seat on the bus. Press E (or the action button) at a stop to get off.');
}
function leaveBus() {
  if (!busRide) return;
  const door = busDoor(busRide.v); busRide = null;
  player.position.copy(door); player.position.y = groundY(door.x, door.z); vy = 0;
  toast('You step off the bus.');
}
function updateBusRide(dt) {
  if (!busRide) return;
  const v = busRide.v; busRide.t += dt;
  if (v.disabled || !v.ai || driving === v) { leaveBus(); return; }
  if (v.ai.stopped && busRide.t > 6) v.ai.stopTimer = Math.max(v.ai.stopTimer, 0.5);   // the driver waits a moment for you at stops
  player.position.copy(v.group.position); player.position.y += 1.0;
  player.rotation.y = v.group.rotation.y;
}
// Using a vehicle that needs a licence you don't hold gets you reported (once per trip).
// Stolen vehicles carry hot plates: a police car that gets a good look may flag them.
function checkHotPlates(dt) {
  if (!inCar || !driving?.hotPlates || driving.platesFlagged) return;
  if (!vehicles.some(p => p.kind === 'police' && !p.disabled && distXZ(p.group.position, driving.group.position) < 30)) return;
  if (Math.random() < dt * 0.12) { driving.platesFlagged = true; raiseWanted(55); toast('🚔 ANPR hit: the police flagged your plates as stolen!'); }
}
function checkVehicleLicences() {
  if (!inCar || !driving) return;
  const v = driving, need = v.kind === 'plane' ? 'pilot' : v.kind === 'boat' || v.kind === 'submarine' ? 'boat' : v.kind === 'motorcycle' ? 'motorbike' : null;
  if (!need || v.licenceReported) return;
  if (licences.has(need)) {
    // a forged licence might get checked once per trip
    if (licences.forged(need) && !v.licenceChecked && (v.kind === 'plane' ? v.group.position.y > 8 : Math.abs(v.speed) > 6)) {
      v.licenceChecked = true;
      licences.check(need, 0.25, need === 'pilot' ? '📡 Air traffic control' : need === 'boat' ? '⚓ The harbour master' : '🚔 A traffic officer');
    }
    return;
  }
  const moving = v.kind === 'plane' ? v.group.position.y > 8 : Math.abs(v.speed) > 6;
  if (!moving) return;
  v.licenceReported = true;
  raiseWanted(need === 'motorbike' ? 20 : 40);
  toast(need === 'pilot' ? '📡 Air traffic control: unlicensed flight reported to the police. (Get a pilot licence at the Licensing Office.)' : need === 'boat' ? '⚓ Harbour master: unlicensed skipper reported. (Get a boat licence at the Licensing Office.)' : '🏍️ Riding without a motorbike licence: police alerted.');
}
function raiseWanted(t = 45) {
  { const p = inCar && driving ? driving.group.position : player.position; if (militarySiteAt(p.x, p.z)) { militaryCrime('A crime on military property'); return; } }   // (the military deal with their own ground, not the city police)
  if (infoMarkets?.patrolsKnown()) t *= 0.7;   // you bought the patrol schedules on the dark web
  if (wanted <= 0) toast('Police alert: stop and surrender to avoid a pursuit.');
  wanted = Math.max(wanted, t);
  policeLastSeen.copy(inCar && driving ? driving.group.position : player.position);
}
// ---- someone else's car: what you can do at it ----
// A car with someone at the wheel: wave, knock on the window, or drag them out and take it. A parked car is locked
// most of the time (decided once per car): unlocked, you just open the door (stealing it); locked, you look in,
// work the lock with a Car Master Key (the lock gauge), or smash the window, which is loud and gets noticed.
const CAR_LIKE = new Set(['car', 'police', 'ambulance', 'pickup', 'van', 'truck', 'suv', 'taxi']);
const carTitle = (v, names) => { const n = names[v.kind] || v.kind; return carDriven(v) ? `The ${n} (someone's driving)` : `A parked ${n}` + (carLocked(v) ? ' (locked)' : ''); };
const carDriven = v => !v.ai.parked;   // traffic that isn't parked has someone at the wheel
const carLocked = v => { if (v.locked == null) v.locked = v.kind === 'police' || Math.random() < 0.75; return v.locked; };
function seenBy(radius = 22) { return peds.some(e => e.alive && !e.hidden && distXZ(e.root.position, player.position) < radius); }
function carActions(v) {
  const list = [];
  if (carDriven(v)) {
    const moving = Math.abs(v.speed) > 1;
    list.push({ label: 'Wave to the driver', run: () => { toast(['🙋 The driver waves back.', '🙋 The driver gives you a puzzled look.', '🙋 The driver nods and drives on.', '📯 The driver honks at you.'][Math.floor(Math.random() * 4)]); } });
    list.push({ label: 'Knock on the window', disabled: moving, note: moving ? 'The car is moving' : null, run: () => toast(['🚗 The window comes down an inch: "What do you want?"', '🚗 "Get away from my car!" The driver locks the doors.', '🚗 The driver ignores you and stares straight ahead.', '🚗 "You need directions?" the driver asks.'][Math.floor(Math.random() * 4)]) });
    list.push({ label: `Drag the driver out (steal it)`, run: () => enterVehicle(v) });
    return list;
  }
  if (!carLocked(v)) { list.push({ label: 'Open the door (steal it)', run: () => { if (seenBy()) raiseWanted(40); enterVehicle(v); } }); return list; }
  list.push({ label: 'Look through the window', run: () => toast(['👀 Empty seats and a parking ticket on the dash.', '👀 A coat on the back seat. Nothing worth much.', '👀 Phone charger, sweet wrappers, a child\'s car seat.', '👀 Spotless inside. Someone loves this car.'][Math.floor(Math.random() * 4)]) });
  const key = hasTool('Car Master Key');
  list.push({ label: 'Open it with the Car Master Key', disabled: !key, note: key ? 'Tap the number fast to work the lock' : 'You need a Car Master Key (Ink, in the Narrows)',
    gauge: key ? { title: 'Working the car lock', fill: 0.085, drain: 0.3, onStart: () => lockTool(true), onDone: () => { v.locked = false; lockTool(false); toast('🔓 Click. The lock gives.'); if (seenBy(18)) { raiseWanted(45); toast('👁️ Someone saw you break into that car.'); } enterVehicle(v); }, onCancel: () => { lockTool(false); toast('You give up on the lock.'); } } : null,
    run: () => {} });
  list.push({ label: 'Smash the window', note: 'Loud: anyone near will notice', run: () => { v.locked = false; burst(at(v.group.position, 1.2), 14, [0xcfe8ff, 0xffffff], 4, 0.05, 0.25, 6, 1); toast('💥 The glass shatters. The alarm starts wailing.'); if (seenBy(40)) raiseWanted(70); enterVehicle(v); } });
  return list;
}
// the key in your hand (and the arms forward) while you work a lock
const lockKey = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: 0xc9b26a, metalness: 0.7, roughness: 0.35 }); const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.09), m); shaft.position.z = 0.06; const bow = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.007, 6, 12), m); lockKey.add(shaft, bow); lockKey.visible = false; }
P.armR.pivot.add(lockKey); lockKey.position.copy(P.armR.end.position); holdOnBody(lockKey, 'hand');
function lockTool(on) { lockKey.visible = on; }
function enterVehicle(v) {
  if(adventureServices?.parachuting){toast('Land before entering a vehicle.');return;}
  if(v.noSteal&&!v.stealable){toast('This is a display car. Buy it at the dealership instead.');return;}
  if(v.disabled){toast('This vehicle is wrecked.');return;}
  if(v.military&&!v.militaryTaken){v.militaryTaken=true;militaryCrime(`Taking a military ${v.kind==='mech'?'mech':'tank'}`);}
  if(v.workMachine&&!v.stolen){takeWorkMachine(v);if(!v.reputationTheft){reputation.record('theft');v.reputationTheft=true;}if(seenBy(40))raiseWanted(30);toast(`You climb into the ${v.name} and fire it up. The crew shout after you!`);}
  if((v.stealable||v.ai)&&!v.reputationTheft){reputation.record('theft');v.reputationTheft=true;}
  if(v.stealable&&!v.stolen){v.stolen=true;if(v.bikeRider)v.bikeRider.root.visible=false;if(v.driver)v.driver.root.visible=false;v.ai??={cruise:0,stopTimer:0};toast(v.kind==='bicycle'||v.kind==='motorcycle'?'You shove the rider off and take the '+(v.kind==='bicycle'?'bike':'motorbike')+'!':'You drag the taxi driver out and take the cab!');}
  v.routeTraffic=false;
  if(v.kind==='plane')adventureServices?.giveEmergencyParachute();
  if (v.disabled) { toast('This vehicle is wrecked. Choose another car.'); return; }
  if (v.ai) {   // carjacking: the driver jumps out and runs, passengers flee
    const driver = peds.find(e => e.alive && !e.hidden && e.ped.state === 'wander' && distXZ(e.root.position, player.position) > 60);
    if (driver && v.kind !== 'boat') {
      const h = v.group.rotation.y;
      driver.root.position.copy(v.group.position).add(new THREE.Vector3(Math.cos(h) * 2, 0, -Math.sin(h) * 2));
      driver.root.position.y = groundY(driver.root.position.x, driver.root.position.z);
      driver.ped.state = 'panic'; driver.ped.panicT = 6;
      // the driver is the car's owner: they saw your face and report it (society.js); the police know the plate now
      if (['car', 'van', 'truck', 'pickup', 'suv', 'motorcycle'].includes(v.kind) && !v.cab && !v.theft) v.theft = society?.carStolen(driver, v.kind === 'motorcycle' ? 'motorbike' : v.kind) || null;
    }
    if (v.passengers?.length) {
      const door = busDoor(v);
      for (const e of v.passengers) { e.hidden = false; e.root.visible = true; e.root.position.copy(door); e.ped.state = 'panic'; e.ped.panicT = 5; }
      v.passengers = [];
    }
    v.ai = null;
    if (v.kind !== 'boat') raiseWanted(v.kind === 'police' ? 120 : 25);
    if (v.kind === 'police') { requestPoliceBackup(); toast('Police car stolen! Backup is pursuing you.'); }
  }
  else if (v.taskDriven) {   // an ambulance, recovery truck or police car out on a job: that's theft too (the job's called off; another is sent)
    if (!v.reputationTheft) { reputation.record('theft'); v.reputationTheft = true; }
    raiseWanted(v.kind === 'police' ? 120 : 40);
    if (v.kind === 'police') { requestPoliceBackup(); toast('Police car stolen! Backup is pursuing you.'); }
    else toast(`You've stolen the ${v.kind === 'ambulance' ? 'ambulance' : v.isTow ? 'recovery truck' : 'van'}.`);
  }
  activeDrivingControls={carMovement:controlPrefs.carMovement,drivingMode:controlPrefs.drivingMode};transmissionAuto=activeDrivingControls.drivingMode==='automatic';gear=1;
  driving = v; inCar = true; action = null;
  if(cameraView==='first'){yaw=v.group.rotation.y+Math.PI;pitch=0;}
  player.visible = false;
  if (v.spaceship) toast('🚀 Spaceship: Space climbs, Shift descends, W/S fly forward/back, A/D turn. Climb past 250 m and you are in space.');
  else if (v.kind === 'plane') toast(v.heli ? '🚁 Helicopter: Space climbs, Shift descends, W/S fly forward/back, A/D turn. Lift off anywhere.' : 'Q/R barrel roll in flight. W/S throttle · A/D turn · Space climb · Shift dive. Take off down the runway!');
  (v.hoverBody || v.group).add(headlight, headlight.target);
  headlight.position.set(0, 0.8, v.length / 2 + 0.1);
  headlight.target.position.set(0, 0, 14);
  if (isRoadVehicle(v)) carControls.attach(v);
}
function exitVehicle(force = false) {
  carControls.detach();
  if(driving?.bridgeFlight&&!force){toast('Wait until the vehicle lands before getting out.');return;}
  const v = driving, h = v.group.rotation.y;
  if(v.kind==='plane'&&!force&&v.alt>groundY(v.group.position.x,v.group.position.z,v.alt)+3){const p=v.group.position.clone();p.x+=Math.cos(h)*4;p.z-=Math.sin(h)*4;player.position.copy(p);player.visible=true;driving=null;inCar=false;vy=-4;onGround=false;pvel.set(Math.sin(h)*v.speed*.3,0,Math.cos(h)*v.speed*.3);adventureServices?.giveEmergencyParachute();adventureServices?.deploy();return;}
  if (v.kind === 'boat') {   // step off onto the pier
    const island=regionalEnvironment?.islands.find(i=>Math.hypot(v.group.position.x-i.x,v.group.position.z-i.z)<i.r+14);
    if(island)player.position.set(island.x,.2,island.z-island.r+2);
    else player.position.copy(v.group.position).add(new THREE.Vector3(2,.2,0));
  } else {
    const side = v.kind === 'bus' ? 2.4 : v.kind === 'plane' ? 4 : v.kind === 'mech' ? 3.2 : v.kind === 'tank' ? 2.4 : v.workMachine ? v.radius + 0.8 : 2;
    player.position.set(v.group.position.x + Math.cos(h) * side, 0, v.group.position.z - Math.sin(h) * side);
    collide(player.position, 0.4);
  }
  player.position.y = groundY(player.position.x, player.position.z);
  player.visible = true;
  driving = null; inCar = false;
}
function mountHorse(pet) {
  if (riding || inCar || sitting || dungeon) { toast('Finish what you\'re doing first.'); return; }
  pet.ridden = true;
  riding = pet;
  player.visible = false;
}
function dismountHorse() {
  if (!riding) return;
  const g = riding.g, h = g.rotation.y;
  player.position.set(g.position.x + Math.sin(h) * 1.6, 0, g.position.z + Math.cos(h) * 1.6);
  collide(player.position, 0.4);
  player.position.y = groundY(player.position.x, player.position.z);
  player.visible = true;
  riding.ridden = false;
  riding = null;
}
function updateRiding(dt) {
  const g = riding.g, dir = inputDir();
  const moving = dir.lengthSq() > 0;
  if (moving) {
    const sprint = keys.ShiftLeft ? 1.6 : 1;
    g.position.addScaledVector(dir, 7 * sprint * dt);
    g.rotation.y = lerpAngle(g.rotation.y, Math.atan2(dir.x, dir.z), 1 - Math.exp(-10 * dt));
  }
  collide(g.position, 0.5);
  g.position.y = groundY(g.position.x, g.position.z, g.position.y);
  player.position.copy(g.position);
  player.rotation.y = g.rotation.y;
}
// Single source of truth for "what would pressing E do right now" — used by
// both the HUD prompt text and interact() itself, so the prompt can never say
// one thing while E actually does another (they were two separately
// maintained priority lists before, and had drifted out of sync).
function resolveInteractTarget() {
  if(adventureServices?.parachuting)return {label:'Parachute: steer to land',action:()=>toast('Use movement controls to steer the parachute toward clear ground.')};
  if(navy?.rider)return {label:'Leave naval vessel at dock',action:()=>navy.leave()};
  if(intercityRail?.rider)return {label:'Leave intercity train at station',action:()=>intercityRail.leave()};
  if(wanted>0&&!transitArrestTarget(transport)&&vehicles.some(v=>v.kind==='police'&&distXZ(v.group.position,player.position)<25))return {label:'Surrender to police',action:()=>{if(inCar&&Math.abs(driving.speed)>1){toast('Stop the car before surrendering.');return;}if(inCar)exitVehicle(true);arrestPlayer();}};
  if(cityServices?.rider)return {label:cityServices.rider.bus?'Leave city bus':'Leave taxi',action:()=>cityServices.leave()};
  if(motorcade?.rider)return {label:'Leave the motorcade',action:()=>motorcade.leave()};
  if(busRide)return busRide.v.ai?.stopped?{label:'Get off the bus',action:leaveBus}:{label:'Riding the bus (gets off at the next stop)',action:()=>toast('The doors only open at bus stops.')};
  if(helipads?.flying)return {label:'Flying by helicopter',action:()=>toast('Sit tight, the pilot will land soon.')};
  if(spaceCentre?.rider)return {label:spaceCentre.state==='landed'?'Leave rocket':spaceCentre.state==='boarding'?'Leave rocket cabin':spaceCentre.state==='countdown'?'Abort launch':'Rocket flight in progress',action:()=>spaceCentre.interact()};
  if (metro?.rider) return { label: 'Leave the subway', action: () => metro.leave() };
  if (skyCity?.rider) return { label: 'Leave the airship', action: () => skyCity.leave() };
  if (riding) return { label: 'Dismount', action: dismountHorse };
  if (transport?.rider) return { label: 'Leave', action: () => transport.leave() };
  if (inCar && driving?.isTow) { const a = recovery?.action(driving, player.position); if (a) return a; }   // tow truck: winch / drop wrecks
  if (inCar) return { label: driving.kind === 'plane' && driving.alt > 3 ? 'Jump with parachute' : 'Get out', action: () => exitVehicle() };
  if (sitting) return withMenu(activeSitSpot?.toilet || activeSitSpot?.label === 'Use the toilet' ? 'Toilet' : 'Sitting', () => [{ label: 'Stand up', run: () => toggleSit(null) }, ...seatActions(activeSitSpot)]);
  if (action) return null;
  // a bus waiting at the stop beside you beats the bench at the stop
  const busHere = !inCar && !inCivicInterior && vehicles.find(b => b.kind === 'bus' && b.ai && b.ai.stopped && !b.disabled && distXZ(b.group.position, player.position) < 6.5);
  if (busHere) return { label: 'Board the bus (2 gold)', action: () => boardBus(busHere) };
  const seat = nearestSitSpot();
  if (seat) {
    // A chair only wins when you're closer to it than to whatever else is in reach (the
    // secretary's desk, a counter, a bed...). Otherwise use that thing.
    const other = inCivicInterior && interiors.active ? interiors.nearest(player.position) : nearestInteractable();
    const seatD = Math.hypot(player.position.x - seat.x, player.position.z - seat.z), otherD = other ? distXZ(player.position, other.pos) : Infinity;
    // (a toilet under the bathroom window: the toilet's menu also opens the window)
    if (isToilet(seat) && seatD < 1.4) return withMenu('Toilet', () => [...toiletActions(seat), ...(other?.window && otherD < 1.4 ? [{ label: other.label, run: () => other.action() }] : [])]);
    if (!other || seatD <= otherD) return { label: seat.label || 'Sit', action: () => toggleSit(seat) };
  }
  if (inCivicInterior) {
    // Inside a home, shop or office you leave through the front door; elsewhere in the
    // building E uses whatever you're standing next to (bed, fridge, till...).
    if (interiors.active) { const s = interiors.nearest(player.position); return s ? asTarget(s) : null; }
    const desk = nearestInteractable();   // e.g. the civic hall's reception counter
    if (desk) return asTarget(desk);
    return { label: 'Leave', action: leaveCivicBuilding };
  }
  if (dungeon) return nearExitPortal() ? { label: dungeon.cleared ? 'Leave the dungeon' : 'Escape (no reward)', action: leaveDungeonFade } : null;
  // a bus waiting at the stop beside you beats the building or person behind the stop
  const stoppedBus = !inCar && vehicles.find(b => b.kind === 'bus' && b.ai && b.ai.stopped && !b.disabled && distXZ(b.group.position, player.position) < 6.5);
  if (stoppedBus) return { label: 'Board the bus (2 gold)', action: () => boardBus(stoppedBus) };
  const service = nearestInteractable();
  if(service&&/^(Talk to|Use Northhaven|Read strategic|Board .*taxi|Board .*city bus|Visit .*dealership|Visit .*tourist office|Speak to hidden quest master|Speak to Technocrat|Speak to Scientist|Speak to Bureaucrat|Speak to Trader|Speak to Theologian|Speak to Sufi|Speak to Teacher|Speak to Imam|Speak to Christian|Speak to Hindu|Speak to Buddhist|Speak to Rabbi|Speak to Engineer|Speak to Doctor|Speak to Tour guide)/.test(service.label))return asTarget(service);
  if (service && (player.position.x > 350 || player.position.x < -350 || service.label === 'Open town travel board' || service.label.startsWith('Board ') || service.label === 'Adopt companion dog' || service.label === 'Claim special training ability' || service.label.startsWith('Enter sewer manhole') || service.label.startsWith('Enter subway') || /^(Take the lift|Board the intercity|Next intercity|Board the bus|Licensing|Talk to|Buy |Play |Use the vending)/.test(service.label))) return asTarget(service);
  // Standing right at a counter, screen or person: use it, even if a door or a parked car is also in reach.
  if (service && distXZ(player.position, service.pos) < 1.6) return asTarget(service);
  if (service?.priority) return asTarget(service);   // rides, stalls, courts, kiosks...
  // Inside a subway stairwell, E shouldn't open a nearby building instead.
  const inStairwell = metro?.entrances?.groundAt(player.position.x, player.position.z) != null;
  const cb = inStairwell || player.position.y > 3 ? null : nearestCivicBuilding();   // not from a rooftop or mountain
  if (cb) { const visit = houseVisits?.gate(cb); if (visit) return visit; return { label: `Enter ${cb.name}`, action: () => enterCivicBuilding(cb) }; }
  const g = nearestGate();
  if (g) return { label: `Enter gate "${g.name}"`, action: () => enterDungeon(g) };
  const v = nearestVehicle();
  if (v) {
    const names = { car: v.cab ? 'taxi' : 'car', police: 'police car', bus: 'bus', boat: 'boat', ambulance: 'ambulance', tank: 'tank', mech: 'mech', bicycle: 'bicycle', motorcycle: 'motorbike' };
    if (v.workMachine) return { label: `${v.stolen ? 'Drive' : 'Steal'} the ${v.name}`, action: () => enterVehicle(v) };
    if (v.ai && !v.stolen && !v.isTow && CAR_LIKE.has(v.kind)) return withMenu(carTitle(v, names), () => carActions(v));
    const label = v.isTow ? (v.company && !careers?.job?.tow ? 'Steal the recovery truck' : 'Drive the recovery truck') : v.kind === 'plane' ? `Fly the ${v.name.toLowerCase()}` : (v.ai && v.kind !== 'boat' && !v.stolen ? 'Steal the ' : ['bicycle','motorcycle'].includes(v.kind) ? 'Ride the ' : 'Drive the ') + (names[v.kind] || v.kind);
    return { label, action: () => enterVehicle(v) };
  }
  const it = nearestInteractable();
  return it ? asTarget(it) : null;   // anything can offer a menu of actions
}
// THE TOILET: E offers a pee, a poo or just sitting down. You can only go if you need to (stats.bladder /
// stats.bowel fill up over the day and after you eat); men pee standing up, everyone else sits. chores.js plays it
// out: aim, push, wipe, flush. Afterwards your hands want washing.
const isToilet = s => !!s && (s.toilet || s.label === 'Use the toilet');
const needWords = n => n >= 80 ? 'You really need to go' : n >= 45 ? 'You need to go' : n >= 20 ? 'You could go' : "You don't need to go";
function toiletActions(seat) {
  const list = [
    { label: 'Have a pee', note: needWords(stats.bladder), run: () => useToilet(seat, 'pee') },
    { label: 'Have a poo', note: needWords(stats.bowel), run: () => useToilet(seat, 'poo') },
  ];
  if (!sitting) list.push({ label: 'Just sit down', run: () => toggleSit(seat) });
  return list;
}
function useToilet(seat, mode) {
  const n = mode === 'pee' ? stats.bladder : stats.bowel;
  if (n < 20) { toast(mode === 'pee' ? "🚽 You try, but nothing comes. You don't need to go yet." : "🚽 You sit there for a while, but nothing's happening. You don't need to go."); return; }
  const stand = mode === 'pee' && playerLook?.sex === 'm';
  if (stand && sitting) toggleSit(null); else if (!stand && !sitting && seat) toggleSit(seat);
  chores?.open('toilet', { mode, stand, need: n });
}
// What else you can do from where you're sitting: the toilet, or the TV you're facing.
function seatActions(seat) {
  const list = isToilet(seat) ? toiletActions(seat) : [];
  if (movieTv?.near?.(8)) list.push({ label: 'Watch TV', run: () => movieTv.show() });
  if (roughSleepSeat(seat)) list.push({ label: 'Sleep rough on the bench', run: () => sleepRough() });   // free, but a poor night (see sleepRough)
  return list;
}
let handsDirty = false, needWarned = {};
// The action menu: E on something with several things to do opens a list (and pauses the game); see action-menu.js
let menuPaused = false;
const actionMenu = createActionMenu({ onPauseChange: p => { menuPaused = p; for (const k in keys) keys[k] = false; } });

function interact() {
  if (actionMenu.picking) return;
  const t = resolveInteractTarget(); if (!t) return;
  if (t.actions) actionMenu.open(t.title || t.label, t.actions()); else if (TALK_RE.test(t.label || '') && npcConversations) talkThrough(t); else t.action();
}
// Talking to someone opens the small talk box (what they say, a few things to ask, and a line to type a reply),
// not a message across the screen: whatever they'd have said in a toast goes into the box instead.
const TALK_RE = /^(Talk to|Speak to|Chat with) /;
let talkCapture = null;
function talkThrough(t) {
  const said = []; talkCapture = s => said.push(s);
  try { t.action(); } finally { talkCapture = null; }
  if (!said.length) return;   // (they opened a menu instead)
  if (npcConversations.open) { for (const x of said) toast(x); return; }   // (they have a talk of their own, a resident say: anything else is a normal message)
  const name = t.label.replace(TALK_RE, '').replace(/\s*\(.*$/, '').replace(/^the /, 'The ').trim();
  const text = said.map(x => String(x).replace(/^[^\p{L}\p{N}"“']+/u, '').trim().replace(/^["“]([\s\S]*?)["”]?$/, '$1')).join(' ');
  npcConversations.talk(name.charAt(0).toUpperCase() + name.slice(1), text);
}
// Several things to do: the prompt says how many, and E opens the menu
const asTarget = it => it.actions ? withMenu(it.title || it.label, it.actions) : { label: it.label, action: it.action };   // anything in the world can offer a menu
const withMenu = (title, actions) => { const list = actions(); return list.length === 1 && !list[0].gauge ? { label: list[0].label, action: list[0].run } : { title, label: `${title}  ·  ${list.length} options`, actions }; };

// =====================================================================
// CIVIC BUILDINGS: real police stations, hospitals, courthouses, libraries,
// etc. from the OSM data are enterable. One shared interior pocket space is
// reused for all of them (like the dungeon arena); the AI generates what's
// actually inside — its purpose, rooms and the people you'd find there —
// per visit, rather than every one having a hand-built unique interior.
// =====================================================================
const CIVIC_OFFSET = new THREE.Vector3(-5000, 0, 0);
let inCivicInterior = false, civicReturnPos = null;
// One shared room, but its colors are retinted per building type on entry (see
// enterCivicBuilding) so a hospital, police station and library don't all look
// identical — a cheap stand-in for genuinely unique interiors per building.
const CIVIC_THEMES = {
  police: { wall: 0xd7dde6, floor: 0x9aa7b8, light: 0xdbe8ff },
  hospital: { wall: 0xf5fbf8, floor: 0xd8ecE4, light: 0xffffff },
  clinic: { wall: 0xf5fbf8, floor: 0xd8ecE4, light: 0xffffff },
  doctors: { wall: 0xf5fbf8, floor: 0xd8ecE4, light: 0xffffff },
  courthouse: { wall: 0xe9e2d0, floor: 0xb9ac8c, light: 0xfff3d6 },
  townhall: { wall: 0xe9e2d0, floor: 0xb9ac8c, light: 0xfff3d6 },
  library: { wall: 0xe3d2b4, floor: 0x8a6a46, light: 0xffecc2 },
  school: { wall: 0xfff3cf, floor: 0xe0c468, light: 0xfff6d9 },
  university: { wall: 0xfff3cf, floor: 0xe0c468, light: 0xfff6d9 },
  fire_station: { wall: 0xf2d3d0, floor: 0x9e3b35, light: 0xffe3df },
  community_centre: { wall: 0xdcefe3, floor: 0x7fbf9a, light: 0xeafff2 },
  job_centre: { wall: 0xdfe4ef, floor: 0x8c97b8, light: 0xeef1ff },
  post_office: { wall: 0xf2e3d0, floor: 0xc98c3b, light: 0xfff0d9 },
  bank: { wall: 0xeef0e4, floor: 0x5c6e4a, light: 0xfaffea },
};
const DEFAULT_CIVIC_THEME = { wall: 0xe8e4d8, floor: 0xcfc9ba, light: 0xfff4d6 };
let civicFloor, civicWalls = [], civicLight;
let civicTvCanvas,civicTvTexture,civicTvScreen,civicTvT=0;
(function buildCivicInterior() {
  // floor: walked on, not a wall (as a collider it filled the whole room, so whoever came in was pushed
  // out through the front wall and stood outside, seeing only the back of a blank wall)
  civicFloor = box(26, 0.3, 20, CIVIC_OFFSET.x, 0.15, CIVIC_OFFSET.z, 0xcfc9ba, false);
  civicFloor.material = new THREE.MeshStandardMaterial({ map: floorTexture(makeTex, 'tiles', 0xffffff, 26, 20), roughness: 0.4 });
  civicWalls.push(box(26, 6, 0.4, CIVIC_OFFSET.x, 3, CIVIC_OFFSET.z - 10, 0xe8e4d8));        // back wall
  civicWalls.push(box(26, 6, 0.4, CIVIC_OFFSET.x, 3, CIVIC_OFFSET.z + 10, 0xe8e4d8));        // front wall
  civicWalls.push(box(0.4, 6, 20, CIVIC_OFFSET.x - 13, 3, CIVIC_OFFSET.z, 0xe8e4d8));
  civicWalls.push(box(0.4, 6, 20, CIVIC_OFFSET.x + 13, 3, CIVIC_OFFSET.z, 0xe8e4d8));
  civicLight = new THREE.PointLight(0xfff4d6, 1.2, 30);
  civicLight.position.set(CIVIC_OFFSET.x, 5, CIVIC_OFFSET.z);
  scene.add(civicLight);
  // A chair facing a TV — sit with E, stand with E again. The TV shows a looping
  // placeholder "channel" (a canvas texture); there's no real video content/streaming
  // infrastructure, so this is an honest stand-in, not an attempt at real shows.
  // Positioned directly on the path from the spawn point (z+8, facing -Z) so you
  // walk straight toward the chair and TV instead of having to go find them.
  box(0.8, 0.9, 0.8, CIVIC_OFFSET.x, 0.45, CIVIC_OFFSET.z + 2, 0x4a3a2a, false);
  box(0.8, 0.9, 0.12, CIVIC_OFFSET.x, 0.95, CIVIC_OFFSET.z + 2.4, 0x4a3a2a, false); // backrest, behind the seat (toward the entrance, away from the TV)
  civicTvCanvas = document.createElement('canvas'); civicTvCanvas.width = 256; civicTvCanvas.height = 160;
  civicTvTexture = new THREE.CanvasTexture(civicTvCanvas);
  const tvScreen = civicTvScreen = mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshBasicMaterial({ map: civicTvTexture }));
  tvScreen.position.set(CIVIC_OFFSET.x, 1.9, CIVIC_OFFSET.z - 9.55);
  box(2.7, 1.8, 0.15, CIVIC_OFFSET.x, 1.9, CIVIC_OFFSET.z - 9.6, 0x1a1a1a, false);
  sitSpots.push({ x: CIVIC_OFFSET.x, z: CIVIC_OFFSET.z + 2, yaw: Math.PI, seatY: 0.9, label: 'Sit and watch TV' }); // face -Z, toward the TV
  // Reception: a front counter with a staff chair and a monitor, and rows of waiting
  // chairs, so police stations, hospitals, schools and the rest have a proper reception.
  const C = CIVIC_OFFSET;
  box(6, 1.1, 0.9, C.x - 7, 0.55, C.z - 5, 0xf2f0ea);                       // counter
  box(6.2, 0.06, 1.1, C.x - 7, 1.13, C.z - 4.9, 0x7a5636, false);           // counter top
  box(0.6, 0.38, 0.04, C.x - 7, 1.42, C.z - 5.2, 0x111111, false);           // monitor
  box(0.55, 0.32, 0.01, C.x - 7, 1.42, C.z - 5.17, 0x2b4a63, false);
  box(0.5, 0.08, 0.5, C.x - 7, 0.5, C.z - 6.2, 0x26292e, false); box(0.48, 0.6, 0.07, C.x - 7, 0.85, C.z - 6.45, 0x26292e, false);   // staff chair
  for (const row of [3.5, 5.5]) for (const dx of [-1.2, -0.4, 0.4, 1.2]) {
    const x = C.x + 8 + dx, z = C.z + row;
    box(0.5, 0.06, 0.5, x, 0.46, z, 0x2f6f8f, false); box(0.5, 0.5, 0.06, x, 0.72, z + 0.22, 0x2f6f8f, false);
    sitSpots.push({ x, z, yaw: Math.PI, seatY: 0.95, label: 'Sit in the waiting area' });
  }
  box(0.6, 0.5, 0.6, C.x + 11.5, 0.25, C.z + 8.5, 0xb5683f, false);         // plant pot
  // Staff behind the counter and people waiting to be seen.
  for (const [x, z, rot, seatTop, outfit] of [[C.x - 7, C.z - 6.2, 0, 0.54, 0x233e54], [C.x + 7.2, C.z + 3.5, Math.PI, 0.49, 0x7a5a3a], [C.x + 8.8, C.z + 5.5, Math.PI, 0.49, 0x3a5a7a]]) {
    const h = makeHumanoid({ outfit, hair: 0x3b2c23, pants: 0x2a2f36 });
    h.root.position.set(x, seatTop - 0.88, z); h.root.rotation.y = rot; h.legL.pivot.rotation.x = h.legR.pivot.rotation.x = -Math.PI / 2;
    if (rot === 0) h.armL.pivot.rotation.x = h.armR.pivot.rotation.x = -1.1;
    scene.add(h.root);
  }
  interactables.push({ pos: new THREE.Vector3(C.x - 7, 0, C.z - 3.9), r: 2, label: 'Speak to reception', action: () => toast('"Hello, how can I help? Take a seat and we\'ll call you."') });
})();
// Homes, shops and offices get real multi-room interiors (see interiors.js); civic
// buildings keep the themed hall above.
// Snack and drink menu used by shop tills, kiosks and vending machines.
const market = createMarketPanel({ money: () => stats.gold, toast, pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); } });
// Buy a vehicle from the filtered shop. place(v, entry) puts it where the seller keeps it.
function openVehicleShop(title, cats, place, { priceMult = 1, illegal = false } = {}) {
  market.open(title, marketItems(cats, { priceMult, tag: illegal ? 'Stolen, re-sprayed, fake plates.' : '' }), (item, colour) => {
    const e = item.entry;
    if (stats.gold < item.price) return `Not enough gold: ${e.name} costs ${item.price.toLocaleString()} and you have ${Math.floor(stats.gold).toLocaleString()}.`;
    stats.gold -= item.price;
    let v;
    if (e.kind === 'car') v = makeVehicle('car', colour, e.style);
    else if (e.kind === 'heli') v = makeHelicopter({ name: e.name, color: colour });
    else if (e.kind === 'spaceship') { v = makeSpaceship({ name: e.name, model: e.model, color: colour }); v.climb = e.climb; }
    else if (e.kind === 'plane') v = makeAircraft({ name: e.name, color: colour, accent: 0x22262b, maxSpeed: e.mph * 0.42, takeoff: e.plane.takeoff, turn: e.plane.turn, jet: e.plane.jet, home: [0, 0] });
    else v = makeVehicle(e.kind, colour);
    applyStats(v, e); v.owned = true; v.ai = null;
    if (illegal) { v.hotPlates = true; v.stolenGoods = true; }
    place(v, e);
    if (v.kind === 'plane') { v.alt = v.group.position.y; v.plane.yaw = v.group.rotation.y; v.home = { x: v.group.position.x, z: v.group.position.z, yaw: v.group.rotation.y }; }
    if (isRoadVehicle(v) || v.kind === 'bicycle') cityServices?.ownedCars?.push(v);
    const need = v.kind === 'plane' || v.kind === 'helicopter' ? 'pilot' : v.kind === 'boat' ? 'boat' : isRoadVehicle(v) && v.kind !== 'bicycle' ? 'driving' : null;
    const lic = need && !licences.has(need) ? ` You'll need a ${need === 'pilot' ? "pilot's" : need === 'boat' ? 'boat' : 'driving'} licence to use it legally (City Hall, or your phone).` : '';
    const msg = `${item.icon} Bought: ${e.name} for ${item.price.toLocaleString()} gold. It's parked outside ${title}.${illegal ? ' Keep your head down: the plates are hot.' : ''}${lic}`;
    toast(msg); return { ok: true, msg };
  }, { tag: illegal ? 'BLACK MARKET' : '', preview: (item, colour) => previewVehicle(item.entry, colour) });
}
// A vehicle exactly as the shop would sell it, built only to be looked at in the shop's live view: it's taken straight back
// out of the world (not in the scene, not in the traffic, not anyone's).
function previewVehicle(e, colour) {
  const n = vehicles.length; let v;
  if (e.kind === 'car') v = makeVehicle('car', colour, e.style);
  else if (e.kind === 'heli') v = makeHelicopter({ name: e.name, color: colour });
  else if (e.kind === 'spaceship') v = makeSpaceship({ name: e.name, model: e.model, color: colour });
  else if (e.kind === 'plane') v = makeAircraft({ name: e.name, color: colour, accent: 0x22262b, maxSpeed: e.mph * 0.42, takeoff: e.plane.takeoff, turn: e.plane.turn, jet: e.plane.jet, home: [0, 0] });
  else v = makeVehicle(e.kind, colour);
  for (let i = vehicles.length - 1; i >= n; i--) { vehicles[i].group?.removeFromParent(); vehicles.splice(i, 1); }
  v.group.removeFromParent(); v.group.position.set(0, 0, 0); v.group.rotation.set(0, 0, 0);
  return v.group;
}
const casino = createCasino({ money: () => stats.gold, spend: n => { stats.gold = Math.max(0, stats.gold - n); }, earn: n => { stats.gold += n; }, toast, pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); } });
const arcade = createArcade({ toast, pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); },
  onFinish(kind, score, won, msg) {
    let tickets = 0; try { tickets = +localStorage.getItem('anotherworld-arcade-tickets') || 0; } catch {}
    tickets += won; try { localStorage.setItem('anotherworld-arcade-tickets', String(tickets)); } catch {}
    toast(`${msg} Score ${score}: +${won} tickets (${tickets} total). Swap 50 at the prize counter.`);
  } });
const licences = createLicences({ caught: () => raiseWanted(70), money: () => stats.gold, spend: n => { stats.gold = Math.max(0, stats.gold - n); }, toast, day: () => reconstructionDays, wanted: () => wanted, pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); } });
const snackShop = createSnackShop({ stats, maxHp, toast: m => toast(m), pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); } });
kitchen = createKitchen({ stats, maxHp, toast: m => toast(m), pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); }, gainXp: n => gainXp(n), bag: () => inventory, bagChanged: () => { if (inventoryOpen) renderInventory(); } });
chores = createChores({ toast: m => toast(m), pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); }, done: (...a) => choreDone(...a) });
function choreDone(kind, score, res = {}) {
    if (kind === 'handwash') { gainXp(1); handsDirty = false; toast(`🧼 Hands washed properly (${Math.round(score)}%). Squeaky clean.`); }
    else if (kind === 'toilet') {
      if (res.mode === 'poo') { stats.bowel = 0; stats.bladder = Math.min(stats.bladder, 10); } else stats.bladder = 0;
      handsDirty = true; needWarned = {}; if (sitting) toggleSit(null);
      toast(res.mode === 'pee' && res.splashed ? '🚽 Flushed, and you wiped up after yourself. Now wash your hands.' : '🚽 Done and flushed. Now wash your hands.');
    }
    else if (kind === 'shower' || kind === 'bath') {
      stats.clean = 100; handsDirty = false; stats.energy = clamp(stats.energy + (kind === 'bath' ? 18 : 12), 0, 100);
      toast(res.scalded ? '🚿 Clean all over… and a bit red: that water was far too hot.' : kind === 'bath' ? '🛁 A long hot soak and a proper wash. You feel brand new.' : '🚿 Clean all over. You feel fresh and wide awake.');
    }
    else if (kind === 'laundry') { stats.energy = Math.max(0, stats.energy - 3); gainXp(3); toast(res.pink ? '👕 Laundry done and pegged out… but everything white is pink now.' : `👕 Laundry done and pegged out (${Math.round(score)}%). Fresh clothes.`); }
    else if (kind === 'dishes') kitchen?.washUp();
}
// Chores: if you've hired a housekeeper (society.js), they've already done it today.
function doChore(kind, o) {
  const who = ['laundry', 'dishes', 'handwash'].includes(kind) && society?.choreByStaff(kind);   // nobody showers for you
  if (who) { const what = { laundry: 'the laundry', dishes: 'the dishes', handwash: 'the towels and soap' }[kind] || 'it'; toast(`🧹 ${who}, your housekeeper, has already done ${what} today.`); if (kind === 'laundry') gainXp(1); else if (kind === 'dishes') kitchen?.washUp(); return; }
  return chores?.open(kind, o);
}
const interiors = buildInteriors({ scene, colliders, camBlockers, sitSpots, makeTex, ramps: stairRamps,
  makePerson: o => makeHumanoid(o), animatePerson: (h, moving, dt, pose) => animateHumanoid(h, pose || null, moving, false, true, dt),
  tvMaterial: new THREE.MeshBasicMaterial({ map: civicTvTexture }),
  hooks: {
    toast: m => toast(m),
    jukebox: () => radio?.open('jukebox', player.position.clone()),
    playerPos: () => player.position,
    resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); },
    kitchen: () => kitchen,
    chore: (k, o) => doChore(k, o),
    careers: what => { if (!careers) return; if (what === 'university') careers.openUniversity(currentVenueName); else if (what === 'jobs') careers.openJobs(); else if (what === 'school') careers.openSchool(); else careers[what]?.(); },
    groceries: name => kitchen?.openGroceries(name),
    leave: () => leaveCivicBuilding(),
    casino: game => casino.open(game, currentVenueName || 'Casino'),
    // Hotels: book a room at reception; a night's sleep restores you and you wake at sunrise.
    hotel(goToRoom) {
      const name = currentVenueName || 'Hotel', booked = hotelBookings.get(name);
      if (booked) { goToRoom(); return; }
      snackShop.open(name + ': rooms', 'hotel', [
        { name: 'Standard room', icon: '🛏️', price: 40, desc: 'Comfy bed, shower. Sleep until morning.', onBuy: () => { if (stats.gold < 40) return false; hotelBookings.set(name, 'Standard room'); setTimeout(() => { snackShop.close(); goToRoom(); }, 50); } },
        { name: 'Deluxe room', icon: '🛁', price: 90, desc: 'Big bed, bath, city view. Breakfast included.', onBuy: () => { if (stats.gold < 90) return false; hotelBookings.set(name, 'Deluxe room'); stats.hunger = Math.min(100, stats.hunger + 40); setTimeout(() => { snackShop.close(); goToRoom(); }, 50); } },
        { name: 'Penthouse suite', icon: '🌆', price: 250, desc: 'Top floor, panoramic windows, full room service.', onBuy: () => { if (stats.gold < 250) return false; hotelBookings.set(name, 'Penthouse suite'); stats.hunger = 100; stats.energy = Math.min(100, stats.energy + 30); setTimeout(() => { snackShop.close(); goToRoom(); }, 50); } },
      ]);
    },
    hotelRoom(goToRoom) { if (!hotelBookings.get(currentVenueName || 'Hotel')) return undefined; goToRoom(); return true; },
    // Community hall activities
    bingo() { if (stats.gold < 3) { toast('Bingo costs 3 gold.'); return; } stats.gold -= 3; const r = Math.random(); if (r < 0.12) { stats.gold += 60; toast('🎱 HOUSE! You win the full house: +60 gold!'); } else if (r < 0.35) { stats.gold += 10; toast('🎱 One line! +10 gold.'); } else toast('🎱 Two numbers short. "Two fat ladies, 88!" Next game in a minute.'); },
    yoga() { if (stats.gold < 5) { toast('The yoga class is 5 gold.'); return; } stats.gold -= 5; stats.energy = Math.min(100, stats.energy + 30); stats.hp = Math.min(maxHp(), stats.hp + 15); toast('🧘 An hour of yoga. Stretched, calm and full of energy (+30 energy, +15 health).'); },
    volunteer() { stats.energy = Math.max(0, stats.energy - 10); prog.xp += 15; toast('🥫 You help pack food parcels for an hour. The organiser thanks you warmly (+15 XP).'); },
    party() { if (stats.gold < 150) { toast('Hiring the hall costs 150 gold.'); return; } stats.gold -= 150; toast('🎉 You throw a party! Half the neighbourhood turns up. Music, dancing, a buffet… and a great reputation.'); },
    shop: (name, kind) => snackShop.open(['pub', 'club', 'restaurant'].includes(kind) && currentVenueName ? currentVenueName : name, kind),
    travel(pos, y, msg, then) {   // stairs, lifts and escalators between floors
      $('fade').style.opacity = 1;
      setTimeout(() => { then?.(); player.position.copy(pos); yaw = y; vy = 0; pvel.set(0, 0, 0); $('fade').style.opacity = 0; if (msg) toast(msg); }, 450);
    },
    eat(amount, cost, msg) {
      if (cost && stats.gold < cost) { toast(`You need ${cost} gold for that.`); return; }
      stats.gold -= cost; stats.hunger = Math.min(100, stats.hunger + amount); toast(msg);
    },
    drink() { stats.energy = Math.min(100, stats.energy + 5); toast('You drink a glass of water.'); },
    arcade(kind) {   // Pixel Palace: games cost 2 gold and win tickets; swap 50 tickets for a prize
      let tickets = 0; try { tickets = +localStorage.getItem('anotherworld-arcade-tickets') || 0; } catch {}
      const save = () => { try { localStorage.setItem('anotherworld-arcade-tickets', String(tickets)); } catch {} };
      if (kind === 'prize') {
        if (tickets < 50) { toast(`You have ${tickets} tickets. Prizes start at 50.`); return; }
        tickets -= 50; save(); toast(`You swap 50 tickets for a ${['giant plush dragon', 'glow-in-the-dark yo-yo', 'Pixel Palace cap', 'tiny robot keyring'][Math.floor(Math.random() * 4)]}! (${tickets} tickets left)`); return;
      }
      const cost = 2;
      if (stats.gold < cost) { toast(`You need ${cost} gold to play.`); return; }
      stats.gold -= cost;
      arcade.start(kind);   // a real game you play yourself; tickets depend on your score
    },
    cinema(what) {   // Starlight Cinema: a ticket gets you in to watch; the concessions sell snacks
      if (what === 'ticket') { if (cinemaTicket === currentVenueName) { toast('🎟️ You already have a ticket. Find a seat and enjoy the film!'); return; } if (stats.gold < 8) { toast('A cinema ticket is 8 gold.'); return; } stats.gold -= 8; cinemaTicket = currentVenueName; toast('🎟️ One adult ticket, screen 1. Take any seat, then press E by the screen to choose the film.'); return; }
      snackShop.open(currentVenueName || 'Cinema', 'visit', [{ name: 'Large popcorn', icon: '🍿', price: 5, hunger: 15 }, { name: 'Nachos with cheese', icon: '🧀', price: 6, hunger: 20 }, { name: 'Hot dog', icon: '🌭', price: 5, hunger: 22 }, { name: 'Pick-n-mix', icon: '🍬', price: 4, energy: 10 }, { name: 'Large cola', icon: '🥤', price: 3, energy: 12 }, { name: 'Ice-cream tub', icon: '🍨', price: 4, hunger: 8, energy: 6 }]);
    },
    rest(amount, msg) { stats.energy = Math.min(100, stats.energy + amount); toast(msg); },
    sleep() {
      $('fade').style.opacity = 1;
      setTimeout(() => { stats.energy = 100; stats.hp = Math.max(stats.hp, maxHp()); $('fade').style.opacity = 0; toast('You sleep for a while and wake up fully rested.'); }, 900);
    },
  } });
let sitting = false, sitReturnPosition = null, activeSitSpot = null;
function updateCivicTv(dt) {
  if(movieTv?.playing)return;
  if (!civicTvCanvas) return;
  civicTvT += dt;
  if (civicTvT < 0.4) return; // redraw a few times a second, not every frame
  civicTvT = 0;
  const ctx = civicTvCanvas.getContext('2d');
  const hue = (performance.now() / 40) % 360;
  ctx.fillStyle = `hsl(${hue},55%,30%)`; ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('CEDAL WORLD TV', 128, 70);
  ctx.font = '12px sans-serif'; ctx.fillText('Channel 1 — nothing on yet', 128, 92);
  civicTvTexture.needsUpdate = true;
}
function nearestSitSpot(maxD = 3) {
  let best = null, bestD = maxD;
  for (const s of sitSpots) {
    if (s.broken || s.taken || Math.abs(player.position.y - ((s.seatY ?? .5) - .5)) > 1.8 || !usableFromHere(s)) continue;   // (taken: a member of staff sits there)
    const d = Math.hypot(player.position.x - s.x, player.position.z - s.z);
    if (d < bestD) { bestD = d; best = s; }
  }
  return best;
}
function toggleSit(spot) {
  if (!sitting) {
    if (!spot || spot.broken || inCar || action) return;
    activeSitSpot = spot;
    sitReturnPosition = player.position.clone();
    sitting = true;
    action = null; mouseHeld = false; vy = 0; pvel.set(0, 0, 0);
    player.position.set(spot.x, (spot.seatY ?? groundY(spot.x, spot.z) + 0.45) - 0.98, spot.z);
    player.rotation.y = spot.yaw;
    toast('Sitting. Press E to stand.');
  } else {
    sitting = false; activeSitSpot = null;
    if (sitReturnPosition) player.position.copy(sitReturnPosition);
    player.position.y = groundY(player.position.x, player.position.z);
    sitReturnPosition = null; vy = 0; pvel.set(0, 0, 0);
    toast('Standing up.');
  }
  updateSitPrompt();
}
// Seats are offered by the one Interact prompt (resolveInteractTarget); the old separate sit prompt
// showed a second copy underneath it, so it's gone.
function updateSitPrompt() {}
function applyCivicTheme(type) {
  const t = CIVIC_THEMES[type] || DEFAULT_CIVIC_THEME;
  civicFloor.material.color.set(t.floor);
  for (const w of civicWalls) w.material.color.set(t.wall);
  civicLight.color.set(t.light);
}
// AI appearances survive tile unloading and browser reloads.
let buildingAppearances = {};
try { const saved = JSON.parse(localStorage.getItem('anotherworld-building-exteriors') || '{}'); if (saved && typeof saved === 'object' && !Array.isArray(saved)) buildingAppearances = saved; } catch {}
function applyBuildingExterior(b, exterior, persist = false) {
  // Real map buildings keep their recorded appearance, including on reload.
  if (b.realWorld || !exterior || typeof exterior !== 'object' || !b.mesh) return;
  const validColor = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);
  if (!validColor(exterior.facadeColor) || !validColor(exterior.roofColor)) return;
  const appearance = { facadeColor: exterior.facadeColor, roofColor: exterior.roofColor,
    signText: typeof exterior.signText === 'string' ? exterior.signText.replace(/[\x00-\x1f]/g, '').slice(0, 40) : b.name.slice(0, 40) };
  const colors = b.mesh.geometry.getAttribute('color'), normals = b.mesh.geometry.getAttribute('normal');
  const base = b.mesh.material.color;
  const tint = hex => { const c = new THREE.Color(hex); c.r /= base.r; c.g /= base.g; c.b /= base.b; return c; };
  const wall = tint(appearance.facadeColor), roof = tint(appearance.roofColor);
  for (let i = b.colorStart; i < b.colorStart + b.vertexCount; i++) {
    const c = normals.getY(i) > 0.5 ? roof : wall; colors.setXYZ(i, c.r, c.g, c.b);
  }
  colors.needsUpdate = true;
  if (b.sign) { b.sign.material.map.dispose(); b.sign.material.dispose(); b.sign.removeFromParent(); b.sign = null; }
  if (appearance.signText) {
    const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 96;
    const ctx = canvas.getContext('2d'); ctx.fillStyle = '#18202c'; ctx.fillRect(0, 0, 512, 96);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(appearance.signText, 256, 48, 480);
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    b.sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
    b.sign.position.set(b.x - CITY_OFFSET.x, b.height + 1, b.z - CITY_OFFSET.z); b.sign.scale.set(8, 1.5, 1); b.group.add(b.sign);
  }
  if (persist) { buildingAppearances[b.id] = appearance; try { localStorage.setItem('anotherworld-building-exteriors', JSON.stringify(buildingAppearances)); } catch {} }
}
// Walk in through a building's door: no need to press E. Push into the doorway (moving toward the
// building) and you're inside. Shops with their shutters down at night stay shut.
let walkInCooldown = 0;
function walkInThroughDoors(dt) {
  walkInCooldown = Math.max(0, walkInCooldown - dt);
  if (walkInCooldown > 0 || inCar || interiors.active || inCivicInterior || dungeon || sitting || action || player.position.y > 3) return;
  const dir = inputDir(); if (dir.lengthSq() < 0.1) return;
  const p = player.position;
  for (const b of civicBuildings) {
    const d = b.door, f = d?.f; if (!f || f.nx == null) continue;
    const fx = f.x + f.nx * 0.7, fz = f.z + f.nz * 0.7;
    if (Math.abs(p.x - fx) > 1.4 || Math.abs(p.z - fz) > 1.4) continue;
    const lateral = Math.abs((p.x - fx) * f.nz - (p.z - fz) * f.nx), along = (p.x - f.x) * f.nx + (p.z - f.z) * f.nz;
    if (lateral > 1.0 || along > 1.3 || along < -0.2) continue;
    if (dir.x * -f.nx + dir.z * -f.nz < 0.55) continue;   // must be walking into the building
    if (!doors?.isOpen(b)) { if (walkInCooldown <= 0) { toast(`${b.name} is closed for the night.`); walkInCooldown = 3; } return; }
    if (houseVisits?.gate(b)) return;   // someone's home: knock with E instead
    walkInCooldown = 2; enterCivicBuilding(b); return;
  }
}
function nearestCivicBuilding() {
  let best = null, bestD = 6;
  for (const b of civicBuildings) {
    if (b.walkIn) continue;   // walk-in buildings: you open the door yourself and walk in (walkin.js)
    if (b.walkThrough) continue;   // the mansions: real houses with a real front door (estate.js, hills.js), not a jump to a stand-in hall
    // Distance to the footprint's nearest edge, not its centroid — the centroid is
    // well inside solid walls for anything bigger than a small house, which made
    // most of the city effectively unenterable (you could never get "close enough").
    let d;
    if (b.door) {
      // A building with a door is entered at its door, never through a back or side wall.
      d = doorReach(b, player.position); if (d == null) continue;
    } else if (b.minX != null) {
      const cx = clamp(player.position.x, b.minX, b.maxX), cz = clamp(player.position.z, b.minZ, b.maxZ);
      d = Math.hypot(player.position.x - cx, player.position.z - cz);
    } else {
      d = Math.hypot(b.x - player.position.x, b.z - player.position.z);
    }
    if (d < bestD) { bestD = d; best = b; }
  }
  return best;
}
async function enterCivicBuilding(b) {
  if (doors && !doors.isOpen(b) && !property?.owns(b.name)) { toast(`${b.name} is closed. The shutters go up at 07:00.`); return; }
  if (property?.owns(b.name)) toast(`🔑 Welcome to your property, ${b.name}.`);
  if(b.structure&&!b.structure.alive){toast('Building closed for reconstruction.');return;}
  action = null;
  civicReturnPos = player.position.clone();
  $('fade').style.opacity = 1;
  let data = null;
  // Venues with a built interior open straight away; the online description just adds flavour when it arrives.
  const fetched = (async () => { try {
    const res = await fetch('/api/civic-interior', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type: b.type, name: b.name }), signal: AbortSignal.timeout(12000) });
    const d = await res.json(); if (!res.ok || d.error) return null;
    if (d?.exterior) applyBuildingExterior(b, d.exterior, true);
    return d;
  } catch { return null; } })();
  if (!interiors.layoutFor(b.type)) data = await fetched;
  else fetched.then(d => { if (d?.description && inCivicInterior && currentVenueName === b.name) toast(d.description); });
  setTimeout(() => {
    const layout = goInside(b);
    if (layout) player.position.copy(layout.spawn); else player.position.set(CIVIC_OFFSET.x, 0, CIVIC_OFFSET.z + 8);
    player.rotation.y = Math.PI;
    yaw = 0; vy = 0; pvel.set(0, 0, 0);
    $('fade').style.opacity = 0;
    const desc = data?.description || `You step into ${b.name}, but it's hard to make out much more right now.`;
    const staff = data?.staff?.length ? ' Staff here: ' + data.staff.map(s => `${s.name} (${s.role})`).join(', ') + '.' : '';
    toast(desc + staff + (layout ? ' Walk around and press E on things to use them. Leave through the front door behind you.' : ' There’s a chair by a TV straight ahead — walk up and press E to sit.'));
  }, 650);
}
let currentVenueName = null, cinemaTicket = null;
// Being inside building b: its rooms (with their lifts, stairs, floors and counters) or the themed civic hall.
function goInside(b) {
  inCivicInterior = true; currentVenueName = b.name;
  const layout = interiors.layoutFor(b.type);
  if (layout) { const shell = b.storeys ? null : buildings.find(q => q.alive && Math.abs(q.x - b.x) < q.w / 2 + 2 && Math.abs(q.z - b.z) < q.d / 2 + 2);   // (how tall it is outside: its lift goes to every floor)
    interiors.enter(layout, { storeys: b.storeys || (shell ? Math.round((shell.top - CURB) / 3) : 2) }); }
  else { interiors.exit(); applyCivicTheme(b.type); }
  return layout;
}
// Reloading (or a game update) inside a building carries on inside it, where you stood, with the way out to the
// street you came in from. Only the position used to be saved: you came back in the room, but the game no longer
// knew you were indoors, so the lift, the counters and the way out were all dead and only flying got you out.
function resumeIndoors(saved) {
  let b = saved?.name && civicBuildings.find(q => q.name === saved.name), back = Array.isArray(saved?.back) ? new THREE.Vector3(...saved.back) : null;
  if (!saved) {   // a save from before this was kept: standing in a room, but which building's? one that has that room
    const room = interiors.roomAt(player.position.x, player.position.z), hall = Math.abs(player.position.x - CIVIC_OFFSET.x) < 14 && Math.abs(player.position.z - CIVIC_OFFSET.z) < 11;
    if (!room && !hall) return;
    b = civicBuildings.find(q => q.door?.g && (room ? interiors.layoutFor(q.type) === room : !interiors.layoutFor(q.type)));
    if (b) { const g = b.door.g.position, f = b.door.f; back = new THREE.Vector3(g.x + f.nx * 2.5, 0, g.z + f.nz * 2.5); }
  }
  if (!b || !back) { if (saved) { player.position.copy(back || player.position); } return; }
  civicReturnPos = back; goInside(b);
}
const hotelBookings = new Map();   // hotel name -> room type booked
function leaveCivicBuilding() {
  $('fade').style.opacity = 1;
  setTimeout(() => {
    inCivicInterior = false;
    interiors.exit();
    sitting = false;
    player.position.copy(civicReturnPos);
    player.position.y = groundY(player.position.x, player.position.z);
    vy = 0;
    $('fade').style.opacity = 0;
  }, 650);
}

// =====================================================================
// BOARD (Stats + Skills tabs) and HOTBAR
// =====================================================================
let boardOpen = false, boardTab = 'stats';
const hex = c => '#' + new THREE.Color(c).getHexString();
function renderBoard() {
  document.querySelectorAll('#board .tab').forEach(b => b.classList.toggle('active', b.dataset.tab === boardTab));
  $('tabStats').style.display = boardTab === 'stats' ? '' : 'none';
  $('tabSkills').style.display = boardTab === 'skills' ? '' : 'none';

  $('lvlText').textContent = `Level ${prog.level} · ${tierLabel(prog.level)}: ${prog.xp} / ${xpToNext()} XP. ${powerTier(prog.level).feat}${hunterGuilds?.licensed?' · Hunter rank '+hunterGuilds.rank:''}`;
  $('xpBar').style.width = (prog.xp / xpToNext() * 100) + '%';
  $('pointsText').textContent = `Points to spend: ${prog.points} (3 per level; defeat enemies and dummies for XP)`;
  const rows = $('statRows');
  rows.innerHTML = '';
  for (const [key, info] of Object.entries(STAT_INFO)) {
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `<div class="info"><div class="stat-name">${info.name}</div><div class="desc">${info.desc}</div></div>
      <div class="val">${prog[key]}</div><button ${prog.points ? '' : 'disabled'}>+</button>`;
    row.querySelector('button').addEventListener('click', () => spendPoint(key));
    rows.appendChild(row);
  }

  const skillRow = (key, s, extra = '') => `<div class="row"><div class="ico">${s.icon}</div><div class="info">
    <div class="stat-name"><span class="kbd">${key}</span>${s.name}</div><div class="desc">${s.desc}</div>
    <div class="meta">Damage ${s.dmg}${extra}</div></div></div>`;
  let html = '<h2>Skills</h2><div class="sub">Basic moves (all characters)</div>';
  html += skillRow('Click', { icon: '⚔️', name: 'M1 Combo', desc: 'Hold or tap for a 4-hit combo. The 4th hit sends enemies flying.', dmg: `${attackDmg()} ×3 + ${Math.round(attackDmg() * 1.8)}` });
  html += skillRow('Q', { icon: '➤', name: 'Dash', desc: 'Quick dash in the direction you are moving. Brief invincibility.', dmg: '0' }, ' · Cooldown 1.5s');
  html += skillRow('F', { icon: '🛡️', name: 'Block', desc: 'Hold to block hits from the front (80% less damage). Guard-break moves go through.', dmg: '0' });
  html += skillRow('R', { icon: 'SP', name: supportSkills?.equipped?supportSkills.name:specialUnlocked ? 'Psychic Grip' : 'Empty special slot', desc: specialUnlocked ? 'Support skills are separate from your elemental class. Open the support collection below.' : 'Reach level 5, find a hidden quest master, and earn a support skill. Training progress: '+specialTrainingKills+'/5.', dmg: specialUnlocked ? String(psyDmg()) : '0' });
  for (const c of characters) {
    html += `<div class="charHead" style="color:${hex(c.fx)}">${c.name}${c === characters[charIdx] ? ' (active)' : ''}</div>`;
    c.skills.forEach((s, i) => { html += skillRow(i + 1, s, ` · Cooldown ${s.cd}s`); });
    html += skillRow('G', c.ult, ' · Needs a full ultimate bar');
  }
  html+='<button id="openSupportSkills">Support skill collection</button>';
  $('tabSkills').innerHTML = html;
  $('openSupportSkills').onclick=()=>supportSkills?.show();
}
document.querySelectorAll('#board .tab').forEach(b => b.addEventListener('click', () => { boardTab = b.dataset.tab; renderBoard(); }));

let slotEls = [];
function buildHotbar() {
  const c = characters[charIdx];
  const slot = (key, s, cls = '', lvl = 0) => `<div class="slot ${cls}" style="--glow:${hex(c.fx)}"><div class="icon">${s.icon}</div>
    <div class="sname">${s.name}</div><div class="key">${key}</div><div class="cd"></div><div class="cdt"></div>
    <div class="lock">🔒<span class="lvl">${Number.isFinite(lvl) ? 'Lv ' + lvl : 'No power'}</span></div></div>`;
  $('hotbar').innerHTML = slot('Q', { icon: '➤', name: 'Dash' }, 'small')
    + slot('R', { icon: 'SP', name: supportSkills?.name||(specialUnlocked?'Psychic':'Empty special') }, 'small')
    + c.skills.map((s, i) => slot(i + 1, s, '', skillLevel(i, c))).join('')
    + slot('G', c.ult, 'ult', ultLevel(c));
  slotEls = [...$('hotbar').children].map(el => ({ el, cd: el.querySelector('.cd'), cdt: el.querySelector('.cdt') }));
}
function updateHotbar() {
  const c = characters[charIdx];
  const set = (s, remaining, total) => {
    s.cd.style.height = (total ? clamp(remaining / total, 0, 1) * 100 : 0) + '%';
    s.cdt.textContent = remaining > 0 ? Math.ceil(remaining) : '';
  };
  set(slotEls[0], dashCd, 1.5);
  set(slotEls[1],supportSkills?.equipped?supportSkills.cooldown:psyCd,supportSkills?.equipped?12:psyCdMax());
  slotEls[1].el.classList.toggle('locked', !specialUnlocked);slotEls[1].el.querySelector('.lvl').textContent=specialUnlocked?'':'Quest';
  c.skills.forEach((s, i) => { set(slotEls[i + 2], c.cds[i], s.cd); slotEls[i + 2].el.classList.toggle('locked', prog.level < skillLevel(i, c)); });
  slotEls[slotEls.length - 1].el.classList.toggle('locked', prog.level < ultLevel(c));
  const u = slotEls[slotEls.length - 1];
  u.cd.style.height = (100 - stats.ult) + '%';
  u.cdt.textContent = stats.ult < 100 ? Math.floor(stats.ult) + '%' : '';
  u.el.classList.toggle('ready', stats.ult >= 100);
}

// =====================================================================
// INPUT
// =====================================================================
const keys = {};
let locked = false, yaw = Math.PI, pitch = 0.18, camDist = 3.4, lastLookAt = 0;   // (close behind the shoulder, like GTA; the wheel zooms 2 to 10 m)
let mobileControls = null;
function requestGameControl() {
  for(const code in keys)keys[code]=false;mouseHeld=false;
  if (mobileControls?.mobile) {
    if (innerHeight >= innerWidth) return;
    locked = true; boardOpen = false; settingsOpen = false; $('board').style.display = 'none'; $('settingsPanel').style.display = 'none'; $('start').style.display = 'none';
    mobileControls.update();applyLayout();
  } else { if(document.pointerLockElement!==renderer.domElement)renderer.domElement.requestPointerLock()?.catch?.(()=>{});applyLayout(); }
}
function pauseMobileGame() { locked = false; mouseHeld = false; $('start').style.display = boardOpen || settingsOpen ? 'none' : 'flex'; }

function toggleBoard(open) {
  if (freeMouse) { freeMouse = false; $('mouseHint').style.display = 'none'; $('crosshair').style.display = ''; }
  if (open && settingsOpen) { settingsOpen = false; $('settingsPanel').style.display = 'none'; }
  if (open && inventoryOpen) { inventoryOpen = false; $('inventoryPanel').style.display = 'none'; }
  boardOpen = open;
  $('board').style.display = open ? 'block' : 'none';
  if (open) {
    renderBoard();
    document.exitPointerLock();
    locked = false;
  } else {
    requestGameControl();
  }
}
$('closeBoard').addEventListener('click', () => toggleBoard(false));

// =====================================================================
// SETTINGS (controls / sound / graphics)
// =====================================================================
// First-person is the default view; third-person is a choice in Settings (remembered once you pick it there).
let playerMoving = false;   // (walking or running this frame: the camera follows your facing then)
let cameraView = 'third';   // set every frame by updateCamera(): the place decides the view, not the player
// The view you picked in Settings; indoors the camera always goes first-person (no seeing through
// roofs and walls), and goes back to your choice when you step outside.
let cameraViewSetting = cameraView;
let firstPersonVehicle = null;
function setCameraView(view) { cameraView = cameraViewSetting = view === 'first' ? 'first' : 'third'; if(cameraView==='first'&&driving){yaw=driving.group.rotation.y+Math.PI;pitch=0;}if(cameraView==='third')pitch=clamp(pitch,-.1,1.2); localStorage.setItem('cameraView', cameraView); localStorage.setItem('cameraViewPicked', '1'); renderSettings(); updateCamera(0); }
let settingsOpen = false, settingsTab = 'controls';
function renderSettings() {
  document.querySelectorAll('#settingsPanel .tab').forEach(b => b.classList.toggle('active', b.dataset.stab === settingsTab));
  $('stabControls').style.display = settingsTab === 'controls' ? '' : 'none';
  $('stabSound').style.display = settingsTab === 'sound' ? '' : 'none';
  $('stabGraphics').style.display = settingsTab === 'graphics' ? '' : 'none';
  $('stabView').style.display = settingsTab === 'view' ? '' : 'none';
  $('stabCharacter').style.display = settingsTab === 'character' ? '' : 'none';
  document.querySelectorAll('#settingsPanel .opt[data-look]').forEach(b => { const [k, v] = b.dataset.look.split(':'); b.classList.toggle('active', k === 'sex' ? playerLook.sex === v : k === 'build' ? Math.abs(playerLook.build - +v) < 0.02 : k === 'beard' ? !!playerLook.beard : false); });
  $('lookTone').value = Math.round(playerLook.tone * 100);
  document.querySelectorAll('[data-view]').forEach(b=>{const selected=b.dataset.view===cameraViewSetting;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
  document.querySelectorAll('#settingsPanel .opt[data-gfx]').forEach(b => b.classList.toggle('active', b.dataset.gfx === 'auto' ? !manualGraphics : manualGraphics && b.dataset.gfx === gfxQuality));
  { const el = $('gfxDevice'), o = optimiser.stats;
    if (el) el.textContent = `This device: ${deviceProfile.why} (${deviceProfile.cores} cores). Auto starts on ${deviceProfile.tier[0].toUpperCase() + deviceProfile.tier.slice(1)} and adjusts as you play. ` +
      `Optimiser: ${o.level ? `easing the load (background systems every ${o.level + 1} frames)` : 'everything at full rate'} · game ${o.simMs} ms, drawing ${o.drawMs} ms per frame.`; }
}
function toggleSettings(open) {
  if (freeMouse) { freeMouse = false; $('mouseHint').style.display = 'none'; $('crosshair').style.display = ''; }
  if (open && boardOpen) { boardOpen = false; $('board').style.display = 'none'; }
  settingsOpen = open;hosting.settingsVisible(open);
  $('settingsPanel').style.display = open ? 'block' : 'none';
  if (open) { mobileControls?.reset();for(const code in keys)keys[code]=false;renderSettings(); document.exitPointerLock(); locked = false; }
  // Settings can also be opened straight from the main menu (the "Too much lag?"
  // link) before a game has actually started — closing it there should just
  // reveal the menu again, not grab pointer lock like resuming gameplay would.
  else if (getComputedStyle($('menu')).display === 'none') requestGameControl();
}
document.querySelectorAll('#settingsPanel .tab').forEach(b => b.addEventListener('click', () => { settingsTab = b.dataset.stab; renderSettings(); }));
document.querySelectorAll('#settingsPanel .opt[data-gfx]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.gfx === 'auto') { manualGraphics = false; localStorage.removeItem('gfxQualityChosen'); setGraphicsQuality(deviceProfile.tier, false); }   // back to what suits this device, adjusting as you play
  else { manualGraphics = true; localStorage.setItem('gfxQualityChosen', '1'); setGraphicsQuality(b.dataset.gfx); }
  renderSettings();
}));
// Settings > Character: change your look; your body is rebuilt with it straight away
function changeLook(fn) { fn(playerLook); savePlayerLook(); people.refresh(P); renderSettings(); }
document.querySelectorAll('#settingsPanel .opt[data-look]').forEach(b => b.addEventListener('click', () => {
  const [k, v] = b.dataset.look.split(':');
  changeLook(l => {
    if (k === 'sex') { l.sex = v; l.hair = Math.min(l.hair, HAIR_STYLES[v].length - 1); if (v === 'f') l.beard = false; }
    else if (k === 'hair') l.hair = (l.hair + +v + HAIR_STYLES[l.sex].length) % HAIR_STYLES[l.sex].length;
    else if (k === 'hairColour') l.hairColour = (l.hairColour + +v + HAIR_COLOURS.length) % HAIR_COLOURS.length;
    else if (k === 'build') l.build = +v;
    else if (k === 'beard') l.beard = l.sex === 'm' && !l.beard;
    else if (k === 'random') { const n = makeLook(Math.random); Object.assign(l, n, { height: 1, build: l.build }); }
  });
}));
$('lookTone').addEventListener('change', e => changeLook(l => { l.tone = +e.target.value / 100; }));
$('settingsBtn').addEventListener('click', () => toggleSettings(true));
$('menuLagSettings').addEventListener('click', () => { settingsTab = 'graphics'; toggleSettings(true); });
$('inventoryBtn').addEventListener('click', () => toggleInventory(true));
$('closeInventory').addEventListener('click', () => toggleInventory(false));
// Dropping your bag: you slip it off your back and it falls to the ground beside you, with everything still in
// it. It stays there (go back and press E on it to pick it up); anyone could take it if you leave it.
let droppedBag = null;
$('dropBagBtn').addEventListener('click', () => {
  if (!hasBag) { toast('You already dropped your bag.'); return; }
  const g = backpack.clone(true), wp = new THREE.Vector3(), wq = new THREE.Quaternion();
  backpack.getWorldPosition(wp); backpack.getWorldQuaternion(wq); g.position.copy(wp); g.quaternion.copy(wq); g.visible = true; scene.add(g);
  const side = new THREE.Vector3(Math.cos(player.rotation.y), 0, -Math.sin(player.rotation.y));   // it swings off to your right and drops
  droppedBag = { g, items: inventory, vel: side.multiplyScalar(1.4).setY(0.6), spin: (Math.random() - 0.5) * 4, landed: false };
  droppedBag.it = { pos: new THREE.Vector3(), r: 1.6, label: 'Pick up your bag', action: () => pickUpBag() };
  hasBag = false; backpack.visible = false; inventory = [];
  toast('You slip your bag off and drop it on the ground. Everything is still in it.');
  renderInventory();
});
function pickUpBag() {
  if (!droppedBag) return; const b = droppedBag; droppedBag = null;
  scene.remove(b.g); const i = interactables.indexOf(b.it); if (i >= 0) interactables.splice(i, 1);
  hasBag = true; backpack.visible = true; inventory = b.items || [];
  toast('You pick your bag up and put it back on.'); renderInventory();
}
function updateDroppedBag(dt) {   // the bag falling to the ground and settling
  const b = droppedBag; if (!b || b.landed) return;
  b.vel.y -= 9.8 * dt; b.g.position.addScaledVector(b.vel, dt); b.g.rotation.x += b.spin * dt * 0.5; b.g.rotation.z += b.spin * dt;
  const floor = groundY(b.g.position.x, b.g.position.z, b.g.position.y + 0.5) + 0.12;
  if (b.g.position.y <= floor) { b.g.position.y = floor; b.landed = true; b.g.rotation.set(-Math.PI / 2 + 0.15, b.g.rotation.y, 0); b.it.pos.copy(b.g.position); interactables.push(b.it); }
}
interiorFloorAt = (x, z, y) => interiors.floorAt(x, z, y);
walkInHooks = interiors.hooks;   // walk-in buildings use the same shop, jobs and sleep actions

$('wearBagBtn').addEventListener('click', () => {
  if (hasBag) { toast('Already wearing your bag.'); return; }
  if (droppedBag && distXZ(droppedBag.g.position, player.position) < 3) return pickUpBag();
  if (droppedBag) { toast('Your bag is where you dropped it. Go back for it and press E on it.'); return; }
  hasBag = true; backpack.visible = true;
  toast('You put the bag back on.');
  renderInventory();
});
$('closeSettings').addEventListener('click', () => toggleSettings(false));
 document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setCameraView(b.dataset.view)));
const savedVolume = localStorage.getItem('masterVolume');
if (savedVolume != null) { $('volumeSlider').value = savedVolume; $('volumeVal').textContent = savedVolume + '%'; }
$('volumeSlider').addEventListener('input', e => {
  $('volumeVal').textContent = e.target.value + '%';
  localStorage.setItem('masterVolume', e.target.value);
});

// =====================================================================
// CUSTOM LAYOUT: drag the HUD/hotbar (desktop) or joystick/buttons (mobile)
// anywhere on screen; positions persist in localStorage.
// =====================================================================
let layoutEditMode = false;
function dragIds(){return mobileControls?.mobile?['hud',...document.querySelectorAll('[data-mobile-control]')].map(el=>typeof el==='string'?el:el.id):['hud','hotbar','settingsBtn'];}
function layoutKey(){return mobileControls?.mobile?'phoneControlLayout-v2':'desktopControlLayout-v2';}
const loadLayout=()=>{try{return JSON.parse(localStorage.getItem(layoutKey())||'{}');}catch{return {};}};
function saveLayoutPos(id,left,top){const L=loadLayout(),el=document.getElementById(id),width=visualViewport?.width||innerWidth,height=visualViewport?.height||innerHeight;L[id]={left:left/Math.max(1,width-el.offsetWidth),top:top/Math.max(1,height-el.offsetHeight)};localStorage.setItem(layoutKey(),JSON.stringify(L));}
function reserveControlSpace(el){if(!['mobileTop','mobileActions','mobileSkills','mobileDirections','mobileGears'].includes(el.parentElement?.id)||document.querySelector('[data-placeholder="'+el.id+'"]'))return;const r=el.getBoundingClientRect(),css=getComputedStyle(el),space=document.createElement('span');space.dataset.placeholder=el.id;space.style.cssText='display:block;visibility:hidden;pointer-events:none;flex-shrink:0;width:'+r.width+'px;height:'+r.height+'px';space.style.gridArea=css.gridArea;el.before(space);}
function applyLayout(){const L=loadLayout(),width=visualViewport?.width||innerWidth,height=visualViewport?.height||innerHeight;for(const id of dragIds()){const el=document.getElementById(id),pos=L[id];if(el&&pos&&el.getClientRects().length){reserveControlSpace(el);el.style.position='fixed';el.style.left=clamp(pos.left,0,1)*Math.max(0,width-el.offsetWidth)+'px';el.style.top=clamp(pos.top,0,1)*Math.max(0,height-el.offsetHeight)+'px';el.style.right='auto';el.style.bottom='auto';el.style.transform='none';}}}
function makeDraggable(el){if(!el||el.dataset.dragBound)return;el.dataset.dragBound='1';let dragging=false,offX=0,offY=0;
 el.addEventListener('pointerdown',e=>{if(!layoutEditMode)return;e.preventDefault();e.stopImmediatePropagation();dragging=true;el.setPointerCapture(e.pointerId);const r=el.getBoundingClientRect();offX=e.clientX-r.left;offY=e.clientY-r.top;},true);
 el.addEventListener('pointermove',e=>{if(!dragging)return;e.preventDefault();e.stopImmediatePropagation();const width=visualViewport?.width||innerWidth,height=visualViewport?.height||innerHeight;reserveControlSpace(el);el.style.position='fixed';el.style.left=clamp(e.clientX-offX,0,width-el.offsetWidth)+'px';el.style.top=clamp(e.clientY-offY,0,height-el.offsetHeight)+'px';el.style.right='auto';el.style.bottom='auto';el.style.transform='none';},true);
 const end=e=>{if(!dragging)return;dragging=false;e.stopImmediatePropagation();const r=el.getBoundingClientRect();saveLayoutPos(el.id,r.left,r.top);};el.addEventListener('pointerup',end,true);el.addEventListener('pointercancel',end,true);
}
function setLayoutEditMode(on){layoutEditMode=on;mobileControls?.reset();for(const id of dragIds()){const el=document.getElementById(id);if(!el)continue;makeDraggable(el);el.style.pointerEvents=on?'auto':'';el.style.outline=on?'2px dashed #ffd166':'';el.style.cursor=on?'grab':'';}$('layoutEditBar').style.display=on?'flex':'none';mobileControls?.update();}
function resetLayout(){localStorage.removeItem(layoutKey());document.querySelectorAll('[data-placeholder]').forEach(el=>el.remove());for(const id of dragIds()){const el=document.getElementById(id);if(el)for(const prop of ['left','top','right','bottom','transform','position'])el.style[prop]='';}mobileControls?.update();toast('Control positions reset.');}
$('layoutEditBtn').addEventListener('click',()=>{settingsOpen=false;$('settingsPanel').style.display='none';if(mobileControls?.mobile){locked=false;}else{freeMouse=true;locked=false;document.exitPointerLock();}setLayoutEditMode(true);});
$('layoutResetBtn').addEventListener('click',resetLayout);
$('signOutBtn').addEventListener('click',()=>{if(confirm('Sign out?'))signOutAndReload();});
// There was no way to back out of a running game (offline/solo or hosted) to the
// main menu short of signing out entirely. Saves first, then reloads — boot()
// finds the existing session and goes straight to the menu, skipping sign-in.
$('leaveToMenuBtn').addEventListener('click',async()=>{if(soloMode)saveSolo();try{if(onlinePlayReady)await onlineAccount.save();}catch(e){toast(e.message);return;}shutDownForReload('Saving…');location.reload();});
$('layoutDoneBtn').addEventListener('click',()=>{setLayoutEditMode(false);freeMouse=false;requestGameControl();});

// =====================================================================
// WAYPOINTS: the travel board sets a waypoint and an on-screen compass arrow
// instead of teleporting outright — you walk/drive there yourself.
// =====================================================================
let waypoint = null;
function setWaypoint(d) { waypoint = { x: d.x, z: d.z, name: d.name }; toast('Waypoint set: ' + d.name + ' — follow the arrow.'); }
function updateWaypoint() {
  const el = $('waypointArrow');
  if (!waypoint) { el.style.display = 'none'; return; }
  // player.position freezes at wherever it was when you got in a vehicle (or
  // mounted a horse) -- the vehicle/horse itself is what actually moves, so use
  // that position for distance/direction while driving/riding, or the waypoint
  // reads as stuck no matter how far you travel.
  const pos = inCar && driving ? driving.group.position : riding ? riding.g.position : player.position;
  const dx = waypoint.x - pos.x, dz = waypoint.z - pos.z, dist = Math.hypot(dx, dz);
  if (dist < 5) { toast("You've arrived at " + waypoint.name + '.'); waypoint = null; el.style.display = 'none'; return; }
  el.style.display = 'flex';
  const rel = angleDiff(yaw, Math.atan2(dx, dz));
  el.querySelector('.arrow').style.transform = `rotate(${rel}rad)`;
  $('waypointLabel').textContent = waypoint.name + ' · ' + Math.round(dist) + 'm';
}

// L toggles the mouse: locked = mouse turns the camera; free = normal cursor, game keeps running
let freeMouse = false;
function setFreeMouse(on) {
  freeMouse = on;
  $('mouseHint').style.display = on ? 'block' : 'none';
  $('crosshair').style.display = on ? 'none' : '';
  if (on) document.exitPointerLock();
  else renderer.domElement.requestPointerLock();
}

addEventListener('keydown', e => {
  if(e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
  if (!e.repeat && e.code === 'Escape' && phone?.open) { phone.back(); return; }   // Esc goes back a screen, like a phone's back button (from the home screen it puts the phone away)
  if (actionMenu.key(e)) { e.preventDefault(); return; }   // the action menu (and a lock you're working) takes the keys first
  if(e.code==='KeyP'&&!e.ctrlKey&&!e.metaKey){if(!e.repeat&&(locked||settingsOpen||hosting.open||$('start').style.display==='flex'))toggleSettings(!settingsOpen);e.preventDefault();return;}
  if(e.code==='KeyS'&&!e.ctrlKey&&!e.metaKey&&(controlPrefs.desktopMovement==='arrows'||e.shiftKey&&!inCar&&!navy?.rider)){if(!e.repeat&&(locked||settingsOpen||$('start').style.display==='flex'))toggleSettings(!settingsOpen);e.preventDefault();return;}
  const movement=movementKey(e.code,controlPrefs.desktopMovement);if(movement)keys[movement]=true;
  if(e.code.startsWith('Arrow'))e.preventDefault();
  if (locked && ['Space', 'Tab'].includes(e.code)) e.preventDefault();
  if (e.repeat) return;
  if (e.code === 'KeyC' && (locked || boardOpen)) { toggleBoard(!boardOpen); return; }
  if (e.code === 'KeyL' && locked && !boardOpen) { setFreeMouse(!freeMouse); return; }
  if(e.code==='KeyM'&&(locked||worldMap?.open)){if(!worldMap?.open)openMap();e.preventDefault();return;}
  if (!locked) return;
  if (inCar && isRoadVehicle(driving) && carControls.keydown(e.code)) return;   // gears, lights, indicators, horn
  if (e.code === 'KeyV') toggleFlashlight();
  if (e.code === 'KeyY' && inCar && !e.repeat && isRoadVehicle(driving)) { radio?.cycle(); return; }
  if (e.code === 'KeyY' && !inCar) cityServices?.callTaxi(player.position.clone());
  if (e.code === 'KeyU' && locked && !e.repeat) society?.openHall();
  if (e.code === 'KeyO' && !e.repeat && system?.active()) system.toggle();
  if (e.code === 'KeyH' && !e.repeat && (locked || phone?.open)) phone?.toggle();
  if (e.code === 'KeyK' && locked && !e.repeat && isOwner()) worldIds?.open();
  if (e.code === 'KeyJ' && military?.toggleSuit()) return;
  if (e.code === 'KeyE') interact();
  if (e.code === 'KeyQ'&&!(inCar&&driving.kind==='plane')) dash();
  if (e.code === 'KeyR'&&!(inCar&&driving.kind==='plane')) psychicGrip();
  if (e.code === 'KeyT') switchChar();
  if (e.code === 'KeyG') useUlt();
  if (e.code === 'KeyM') { worldMap?.show(); } // temporary test-only fast travel to the real-world map patch
  if (e.code === 'KeyI' && !settingsOpen && !boardOpen) toggleInventory(!inventoryOpen);
  if (['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) useSkill(Number(e.code.slice(5)) - 1);
  if (e.code === 'KeyN' && inCar && isRoadVehicle(driving)) { toast('Choose transmission in Settings before entering your next vehicle.'); }
});
addEventListener('keyup', e => {const code=movementKey(e.code,controlPrefs.desktopMovement);if(code)keys[code]=false;});
// Switching windows/tabs never fires keyup for whatever was held, so a movement
// key can get stuck "down" forever. Clear all held keys the moment focus leaves.
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouseHeld = false; });
addEventListener('mousemove', e => {
  if (!locked || cine || freeMouse) return;
  yaw -= e.movementX * 0.0025; if (e.movementX || e.movementY) lastLookAt = performance.now();
  pitch = clamp(pitch + e.movementY * 0.0025, cameraView === 'first' ? -1.4 : -.1, cameraView === 'first' ? 1.4 : 1.2);
});
addEventListener('mousedown', e => { if (locked && e.button === 0 && inCar && (driving?.kind === 'tank' || driving?.kind === 'mech')) { vehicleFire(); return; } if (locked && e.button === 0 && !e.target?.closest?.('button, a, input, select, textarea, [role="button"], section, dialog')) { mouseHeld = true; m1(); } });   // tapping a HUD button (torch, taxi, career...) shouldn't also throw a punch
addEventListener('mouseup', e => { if (e.button === 0) mouseHeld = false; });
addEventListener('wheel', e => {
  // Only zoom the game camera while actually playing — scrolling over an open
  // board/panel (the stats board, the travel board, etc.) used to zoom the
  // camera behind it too, making it look like the view was randomly resizing.
  if (!locked || boardOpen || freeMouse || document.getElementById('placesTravel')?.hidden === false) return;
  camDist = clamp(camDist + Math.sign(e.deltaY) * 0.6, 2, 10);
});

const startEl = $('start');
// Was calling renderer.domElement.requestPointerLock() directly — iOS Safari has
// never implemented the Pointer Lock API at all, so that method doesn't exist
// there and calling it threw, leaving the "Click to play"/"Paused" overlay stuck
// on screen forever with no way to actually start or resume. requestGameControl()
// already has the correct mobile-safe branch (used everywhere else this needs
// to happen); the raw overlay just wasn't wired to it.
startEl.addEventListener('click', () => requestGameControl());
document.addEventListener('pointerlockchange', () => {
  if (mobileControls?.mobile) return;
  const pointerOn = document.pointerLockElement === renderer.domElement;
  if (pointerOn && freeMouse) { freeMouse = false; $('mouseHint').style.display = 'none'; $('crosshair').style.display = ''; }
  locked = pointerOn || freeMouse;    // with a free mouse the game keeps running
  if (locked && boardOpen) { boardOpen = false; $('board').style.display = 'none'; }
  if (!locked) mouseHeld = false;
  startEl.style.display = locked || (worldMap?.open||movieTv?.open||npcConversations?.open||society?.open||worldIds?.isOpen||infoMarkets?.open||bankPanel?.open||story?.open||system?.open||phone?.open||adventureServices?.open||supportSkills?.open||cityServices?.open)||roomChat.open || boardOpen || settingsOpen || layoutEditMode || inventoryOpen || basements?.busy || homeBuilder?.isOpen ? 'none' : 'flex';
  if (!locked) startEl.querySelector('p').textContent = 'Paused. Click to resume';
});
// If pointer lock is blocked, play without it (mouse movement still turns the camera).
document.addEventListener('pointerlockerror', () => {
  locked = true;
  boardOpen = false;
  $('board').style.display = 'none';
  startEl.style.display = 'none';
});

// =====================================================================
// UPDATE
// =====================================================================
const DAY_LEN = 8 * 3600; // seconds per in-game day: the clock runs 3x faster than real time (a day lasts 8 real hours)
let reconstructionDays = 0;
let basements = null, roomDoors = null, neighbours = null, venueFences = null, slum = null, rent = null, systemOrb = null, voice = null, systemVoice = null, storyVoice = null, homeKitCtx = null, adminEstate = null, seasons = null, resortBeach = null, beachLife = null, hospitalPlus = null, portPlus = null, navyPlus = null, funfair = null, fairExtras = null, fairGames = null, sportsGames = null, ventura = null, recCentre = null, grandPark = null, flowerPark = null, homePark = null, buildingSites = null, roadWear = null, circus = null, tunnel = null, branches = null, university = null, careers = null, recovery = null;
let dayTime = 0.1;   // 0 = sunrise, 0.25 = noon, 0.5 = sunset
// Weather: cycles clear/rain on its own timer, independent of day/night.
let weatherState = 'clear', weatherT = 90 + rand() * 120;
$('weatherBadge').textContent = '☀️ Clear'; $('weatherBadge').style.display = 'none';   // (the weather is on your phone now)
let WEATHER_CYCLE = ['clear', 'rain', 'clear', 'snow'], weatherIdx = 0;   // replaced by the season's cycle once seasons.js starts
const WEATHER_LABEL = { clear: '☀️ Clear', rain: '🌧️ Raining', snow: '❄️ Snowing' };
const RAIN_TOP = new THREE.Color(0x56697c), RAIN_HAZE = new THREE.Color(0x7d91a6), RAIN_LIGHT = new THREE.Color(0x8fa9c4);
let rain = null, playerIndoors = false;
// The weather ahead is decided in advance (what comes next, and for how long), so the Weather app's forecast is the
// weather you'll actually get, the way a forecast should be.
const weatherSpell = s => s === 'clear' ? 90 + rand() * 120 : s === 'snow' ? 50 + rand() * 40 : 45 + rand() * 45;
let weatherAhead = [];
function planWeather() { let i = weatherIdx; while (weatherAhead.length < 12) { i = (i + 1) % WEATHER_CYCLE.length; weatherAhead.push({ state: WEATHER_CYCLE[i], secs: weatherSpell(WEATHER_CYCLE[i]) }); } }
function weatherForecast() {   // what's coming, in game-clock times (a real second is 24*3600/DAY_LEN game seconds)
  planWeather(); const k = 86400 / DAY_LEN, now = (dayTime * 24 + 6) % 24 * 3600; let t = weatherT;
  const out = [{ state: weatherState, label: WEATHER_LABEL[weatherState], from: now, to: now + weatherT * k }];
  for (const w of weatherAhead) { out.push({ state: w.state, label: WEATHER_LABEL[w.state], from: now + t * k, to: now + (t + w.secs) * k }); t += w.secs; }
  return { spells: out, cycle: [...WEATHER_CYCLE], season: seasons?.calendar?.season };
}
function updateWeather(dt) {
  weatherT -= dt;
  if (weatherT <= 0) {
    planWeather(); const w = weatherAhead.shift();
    weatherIdx = (weatherIdx + 1) % WEATHER_CYCLE.length; const next = w.state;
    weatherState = next;
    weatherT = w.secs;
    toast(next === 'clear' ? 'The weather has cleared up.' : next === 'snow' ? 'Snow is starting to fall.' : 'Rain is moving in.');
    $('weatherBadge').textContent = WEATHER_LABEL[weatherState];
    if (weatherState === 'snow') toast('Roads are icy — cars handle looser, and trams/buses have paused service.');
  }
  // Trams/buses/trains pause during snow rather than sliding around on ice --
  // forcing a perpetual "doors open, waiting" state is the only hook available
  // from here without reaching into transport.js's own update loop.
  if (weatherState === 'snow') for (const s of transport?.services ?? []) { s.doors = true; s.wait = 2; }
  if (weatherState === 'snow' && !spaceCentre?.inSpace && !metro?.underground && !sewers?.underground && Math.random() < 0.9) {
    for (let i = 0; i < (touchDevice ? 2 : 6); i++) {   // fewer weather particles on phones
      const a = rand() * Math.PI * 2, r = rand() * 16;
      const x = player.position.x + Math.cos(a) * r, z = player.position.z + Math.sin(a) * r;
      if (weatherState === 'snow') spawnParticle(new THREE.Vector3(x, player.position.y + 9, z), new THREE.Vector3((Math.random() - 0.5), -2.5, (Math.random() - 0.5)), 0xffffff, 0.07, 1.6, -2.5);
    }
  }
}

// Firefighters respond to active fires (buildings/vehicles burning) instead of
// just standing by the station forever — they walk over, work it for a bit,
// then actually put it out early and head back.
// Touching fire burns you unless you're the Fire character (immune to your
// own element, same as real-world logic for everyone else).
let fireBurnWarned = false;
function updateFireDamage(dt) {
  if (charIdx === 0 || inCar) { fireBurnWarned = false; return; }
  const nearFire = activeFires.some(f => distXZ(f.pos, player.position) < 2.2);
  if (nearFire) {
    stats.hp -= 12 * dt * defMul(); noteHpLoss('Burning: move away from the fire');
    if (!fireBurnWarned) { fireBurnWarned = true; toast("You're burning! Get away from the fire."); }
  } else fireBurnWarned = false;
}
function updateFirefighters(dt) {
  for (const f of firefighters) {
    const p = f.h.root.position;
    if (f.state === 'idle') {
      const target = activeFires.find(fire => !fire.claimed);
      if (target) { target.claimed = true; f.fire = target; f.state = 'responding'; }
    } else if (f.state === 'responding') {
      if (!activeFires.includes(f.fire)) { f.state = 'idle'; f.fire = null; continue; }   // fire burned out on its own
      const dir = new THREE.Vector3(f.fire.pos.x - p.x, 0, f.fire.pos.z - p.z);
      if (dir.length() < 1.5) { f.state = 'working'; f.waitT = 5; }
      else { dir.normalize(); p.addScaledVector(dir, 2.5 * dt); f.h.root.rotation.y = Math.atan2(dir.x, dir.z); animateHumanoid(f.h, null, true, false, true, dt); }
    } else if (f.state === 'working') {
      f.waitT -= dt;
      if (f.waitT <= 0) {
        if (activeFires.includes(f.fire)) f.fire.task.t = f.fire.task.dur;   // force the fire's task to end now
        f.state = 'returning';
      }
    } else if (f.state === 'returning') {
      const dir = new THREE.Vector3(f.home.x - p.x, 0, f.home.z - p.z);
      if (dir.length() < 0.5) { f.state = 'idle'; f.fire = null; f.h.root.rotation.y = Math.PI; }
      else { dir.normalize(); p.addScaledVector(dir, 2.5 * dt); f.h.root.rotation.y = Math.atan2(dir.x, dir.z); animateHumanoid(f.h, null, true, false, true, dt); }
    }
    p.y = groundY(p.x, p.z);
  }
}
let swimming = false, waterExhausted = false;
// Signs and banners: a flat panel showing its picture on both faces reads backwards from behind. Give every such
// panel a proper back face (the same picture, turned round) so text reads correctly from either side.
function fixMirroredSigns(root = scene) {
  let n = 0; const list = [];
  root.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.userData.twoFaced || o.userData.signBack) return; const m = o.material;
    if (Array.isArray(m) || !m?.map || m.side !== THREE.DoubleSide || o.geometry?.type !== 'PlaneGeometry') return;
    if (!(m.map.isCanvasTexture || m.map.image instanceof HTMLCanvasElement)) return; list.push(o); });
  for (const o of list) { o.material.side = THREE.FrontSide; const back = new THREE.Mesh(o.geometry, o.material); back.rotation.y = Math.PI; back.userData.signBack = true; back.castShadow = o.castShadow; o.add(back); o.userData.twoFaced = true; n++; }
  return n;
}
// the height of the water's surface here: a pool can sit above the ground (its waterY); the sea and lakes are at 0
function waterLevelAt(x,z){const r=poolZones.find(r=>x>r.minX&&x<r.maxX&&z>r.minZ&&z<r.maxZ);return r?.waterY??0;}
function isSeaWater(x,z,bodyY = null) {
  if (poolZones.some(r => x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ)) return true;   // swimming pools
  if(navy?.groundAt(x,z)!=null)return false;
  if(resortBeach?.groundAt(x,z)!=null)return false;   // the new sand and the jetty aren't sea
  if(regionalEnvironment?.groundAt(x,z)!=null)return false;
  if(poisonLand?.groundAt(x,z)!=null)return false;   // Poison Land's island and its bridge
  if(deepCity?.inside(x,z,bodyY??player?.position.y??0))return false;   // inside Deephaven's dome or tunnel there's air
  if(harbourBridge&&harbourBridge.groundAt(x,z,bodyY ?? (inCar&&driving?driving.group.position.y:player.position.y))!=null)return false;
  if (waterZones.some(w=>Math.hypot(x-w.x,z-w.z)<w.r)) return true;
  if (x > BRIDGE_X - BRIDGE_HALF_W && x < BRIDGE_X + BRIDGE_HALF_W) return z>=GAP0&&z<=GAP1&&liftBridgeSurface(z,bridgeLiftAngle,BRIDGE_Y,GAP0,GAP1).height==null;
  if (x >= RIVERSIDE_X0 && x <= RIVERSIDE_X1 && z >= RIVERSIDE_Z0) return false;
  if (x >= CAPITAL_X0 && x <= CAPITAL_X1 && z >= CAPITAL_Z0) return false;
  return x>=-300&&x<=300&&z>SEA_Z&&z<900&&!(x>18&&x<22&&z<206)&&harbour?.groundAt(x,z)==null;
}
function updateSwimming(dt) {
  if (!swimming) { swimming=true; action?.end?.(action); action=null; sitting=false; activeSitSpot=null; toast('Swimming: move toward shore to get out. Run uses more stamina.'); }
  playerBlocking=false;mouseHeld=false;onGround=false;
  const dir=inputDir(),moving=dir.lengthSq()>0,sprint=keys.ShiftLeft&&stats.energy>0;
  const waterPower=charIdx===2;
  player.position.addScaledVector(dir,(stats.energy<=0?1: sprint?4:2.3)*(waterPower?1.3:1)*dt);
  player.position.addScaledVector(pvel,dt);pvel.multiplyScalar(Math.max(0,1-4*dt));collide(player.position,.4);
  stats.energy=Math.max(0,stats.energy-dt*(waterPower ? .12 : sprint ? 1.8 : moving ? .65 : .2));
  if(stats.energy===0){stats.hp=Math.max(0,stats.hp-12*dt);noteHpLoss('Exhausted while swimming: get to shore');if(!waterExhausted){waterExhausted=true;toast('Exhausted in the water! Get to shore or a dock ladder.');}}
  else waterExhausted=false;
  const targetY=(stats.energy>0?-1.05:-1.35)+waterLevelAt(player.position.x,player.position.z);   /* a raised pool's water is higher than the sea */
  player.position.y=lerp(player.position.y,targetY,1-Math.exp(-4*dt));vy=0;
  playerMoving = moving; if(moving)player.rotation.y=lerpAngle(player.rotation.y,Math.atan2(dir.x,dir.z),1-Math.exp(-5*dt));
  animateHumanoid(P,null,moving,false,false,dt);P.rig.rotation.x=-.6;
  if(!isSeaWater(player.position.x,player.position.z)){swimming=false;waterExhausted=false;P.rig.rotation.x=0;player.position.y=groundY(player.position.x,player.position.z);onGround=true;toast('Back on dry ground.');}
}
function updatePlayer(dt) {
  vehiclesSolid = true;
 if(adventureServices?.parachuting){const p=player.position;const input=locked?inputDir():new THREE.Vector3();p.addScaledVector(input,5*dt);p.addScaledVector(pvel,dt);pvel.multiplyScalar(Math.max(0,1-dt*2));p.y-=3.8*dt;const floor=groundY(p.x,p.z,p.y);if(p.y-floor<3)collide(p,.4);if(p.y<=floor+.2){p.y=floor;vy=0;onGround=true;adventureServices.land();}animateHumanoid(P,'fall',false,false,false,dt);return;}

  if(navy?.rider||intercityRail?.rider||helipads?.flying||busRide||skyCity?.rider){animateHumanoid(P,'sit',false,false,true,dt);return;}
  if(cityServices?.rider){animateHumanoid(P,'sit',false,false,true,dt);return;}
  if(motorcade?.rider){animateHumanoid(P,'sit',false,false,true,dt);return;}
  if(spaceCentre?.rider){animateHumanoid(P,'sit',false,false,true,dt);return;}
  if(metro?.rider){animateHumanoid(P,'sit',false,false,true,dt);return;}
  if(transport?.rider){animateHumanoid(P,'sit',false,false,true,dt);return;}
  if (isSeaWater(player.position.x,player.position.z) && player.position.y < .2 + waterLevelAt(player.position.x,player.position.z)) return updateSwimming(dt);
  if (swimming) { swimming=false; waterExhausted=false; P.rig.rotation.x=0; }
  if (sitting) { animateHumanoid(P, 'sit', false, false, true, dt); return; }
  if (routine) { runRoutine(dt); return; } // frozen in the chair until E is pressed again, but still visibly seated
  playerStun = Math.max(0, playerStun - dt);
  iFrames = Math.max(0, iFrames - dt);
  m1Cd = Math.max(0, m1Cd - dt);
  if (mouseHeld) m1();

  const dir = inputDir();
  const moving = dir.lengthSq() > 0;
  const moveFrom = player.position.clone();   // where this frame's move starts (see sweepCollide)
  playerBlocking = !!keys.KeyF && !action && playerStun <= 0;
  const canMove = !action && playerStun <= 0;
  const sprinting = canMove && moving && keys.ShiftLeft && stats.energy > 0 && !playerBlocking;
  playerMoving = canMove && moving;
  if (canMove && moving) {
    player.position.addScaledVector(dir, (sprinting ? 9 : 5) * (adminFlying ? (sprinting ? 4 : 2) : 1) * (sewers?.movementScale(player.position) ?? 1) * (metro?.movementScale(player.position)??1) * speedMul() * (playerBlocking ? 0.35 : 1) * dt);
    if (!playerBlocking) player.rotation.y = lerpAngle(player.rotation.y, Math.atan2(dir.x, dir.z), 1 - Math.exp(-12 * dt));
  }
  if (sprinting) stats.energy -= 3 * drainMul() * dt;
  if (canMove && keys.Space && onGround) { vy = characters[charIdx].jump; onGround = false; }

  if (action) {
    action.t += dt;
    action.update?.(dt, action.t, action);
    if (action && (action.t >= action.dur || action.done)) { const a = action; action = null; a.end?.(a); }
  }

  player.position.x += pvel.x * dt;
  player.position.z += pvel.z * dt;
  pvel.multiplyScalar(Math.max(0, 1 - 6 * dt));
  if (adminFlying && !(isAdmin && adminGod)) adminFlying = false;
  if (adminFlying) vy = ((keys.Space ? 1 : 0) - (keys.KeyZ ? 1 : 0)) * (sprinting ? 16 : 7);   // admin flight: Space up, Z down
  else if (!action?.noGravity) vy -= 25 * dt;
  player.position.y += vy * dt;
  // walls only stop you near the ground while flying (the city's walls have no tops, so high up you'd hit thin air)
  if (!adminFlying || player.position.y < groundY(player.position.x, player.position.z) + 3.5) sweepCollide(moveFrom, player.position, 0.4);
  // Deephaven's dome and tunnel are the only way out (the lift): a wall can't push you out into the sea, where the
  // ground above would catch you and put you back on the surface.
  if (deepCity && moveFrom.y < -3 && deepCity.inside(moveFrom.x, moveFrom.z, moveFrom.y) && !deepCity.inside(player.position.x, player.position.z, player.position.y)) { player.position.x = moveFrom.x; player.position.z = moveFrom.z; }
  const floorY = groundY(player.position.x, player.position.z);
  if (player.position.y <= floorY) {
    // Fall damage: only kicks in past a safe landing speed (roughly a two-storey
    // drop), so normal jumps/stairs/ledges never hurt — just real falls.
    if (!onGround && vy < -14 && iFrames <= 0 && !isSeaWater(player.position.x, player.position.z)) {
      const fallDmg = Math.round((-vy - 14) * 2.2) * defMul();
      if (fallDmg > 0) {
        stats.hp -= fallDmg; noteHpLoss('Fall damage');
        popText(at(player.position, 2.2), Math.round(fallDmg), 'taken');
        $('hurt').style.opacity = 1; setTimeout(() => $('hurt').style.opacity = 0, 150);
        shake = Math.max(shake, Math.min(0.5, fallDmg / 60));
        playerStun = Math.max(playerStun, 0.3);
      }
    }
    player.position.y = floorY; vy = Math.max(0, vy); onGround = true; if (adminFlying && !keys.Space) vy = 0;
  }
  else if (player.position.y - floorY > 0.2) onGround = false;

  const pose = action?.pose ?? (actionMenu.picking ? 'pick' : playerBlocking ? 'block' : playerStun > 0 ? 'stunned' : null);
  animateHumanoid(P, pose === 'slash' ? 'punchR' : pose, moving && canMove, sprinting, onGround, dt);
  if (pose === 'slash') P.armR.pivot.rotation.x = lerp(-2.8, -0.4, clamp(action.t / 0.18, 0, 1));
  P.rig.rotation.x = lerp(P.rig.rotation.x, playerStun > 0 ? -0.3 : 0, 1 - Math.exp(-15 * dt));

  if (bloodArmour > 0) {   // dark red armour glints while Blood Armour lasts
    bloodArmour -= dt;
    if (Math.random() < 0.5) spawnParticle(at(player.position, 0.3 + Math.random() * 1.4).add(randUnit().multiplyScalar(0.45)), new THREE.Vector3(0, 0.6, 0), pick(BLOOD), 0.1, 0.4);
  }
  if (awaken > 0) {   // flaming aura while awakened
    awaken -= dt;
    spawnParticle(at(player.position, Math.random() * 1.8).add(randUnit().multiplyScalar(0.5)), new THREE.Vector3(0, 2.5, 0), pick(FIRE), 0.12, 0.5);
  }
}

const busDoor = v => v.group.localToWorld(new THREE.Vector3(2.0, 0, v.length / 2 - 1.5)).setY(CURB);

// A vehicle you are driving, or one that is parked
const isRoadVehicle = v => ['car', 'police', 'bus','ambulance','motorcycle'].includes(v.kind);
// Everything on wheels or tracks that has to stop at a wall: the road vehicles, and bicycles, tanks, mechs and the
// work machines (excavators, dump trucks, rollers...). Those used to drive straight through buildings.
const solidVehicle = v => isRoadVehicle(v) || v.kind === 'bicycle' || v.kind === 'tank' || v.kind === 'mech' || !!v.workMachine;
// how heavy it is in a collision (kg): a tank or a mech shoves a car aside; a bicycle bounces off one
const collisionMass = v => v.kind === 'tank' || v.kind === 'mech' ? 40000 : v.workMachine ? 15000 : v.kind === 'bus' ? 12000 : v.kind === 'bicycle' ? 120 : v.kind === 'motorcycle' ? 350 : 1500;
function vehicleVelocity(v) { return v.slideVelocity||{ x: Math.sin(v.group.rotation.y) * v.speed, z: Math.cos(v.group.rotation.y) * v.speed }; }
function damageVehicle(v, deltaSpeed, point, opt) {
  if(deltaSpeed>3&&point.distanceTo(player.position)<60)worldAudio?.impact(deltaSpeed);
  if (!isRoadVehicle(v)) {   // a bicycle doesn't dent, but its rider gets hurt (tanks, mechs and the work machines shrug it off)
    if (v === driving && v.kind === 'bicycle' && deltaSpeed > 4 && !v.crashCooldown) { v.crashCooldown = 0.5; stats.hp = Math.max(0, stats.hp - impactDamage(deltaSpeed, 0.6)); noteHpLoss('Bike crash'); shake = Math.max(shake, Math.min(0.8, deltaSpeed / 20)); toast('You came off the bike.'); }
    return;
  }
  const damage = impactDamage(deltaSpeed);
  if (damage <= 0) return;
  v.health = Math.max(0, (v.health ?? 100) - damage);
  v.crashCooldown = 0.3;applyVehicleCondition(v);conditions?.crash(point, deltaSpeed, v === driving);
  // hit a tree? it takes damage too, and falls over at 0%
  const tr = opt?.tree !== undefined ? null : forest.nearest(point.x, point.z, 3.2) || woodland?.nearest(point.x, point.z, 3.2), treeHit = opt?.tree || (tr && (tr.wood ? woodland : forest).damage(tr, deltaSpeed, v.group.position.x, v.group.position.z));
  const treeNote = !treeHit ? '' : treeHit.fell ? ' · 🌳 You knocked the tree down!' : ` · 🌳 Tree condition ${Math.ceil(treeHit.before)}% → ${Math.ceil(treeHit.after)}%`;
  if (deltaSpeed > 5) burst(at(point, 0.7), Math.min(25, Math.ceil(deltaSpeed)), [0xffc266, 0x777777], 5, 0.08, 0.3, 8, 1);
  if (deltaSpeed > 8) breakLampsNear(point, 1.5);   // ram a lamp post hard enough and it goes down
  if (v === driving) {
    stats.hp = Math.max(0, stats.hp - impactDamage(deltaSpeed, v.kind === 'motorcycle' ? 0.3 : v.kind === 'bus' ? 0.08 : 0.12)); noteHpLoss('Car crash');   // (a motorcyclist has nothing round them)
    shake = Math.max(shake, Math.min(0.8, deltaSpeed / 35));
    toast('Crash! Vehicle condition: ' + Math.ceil(v.health) + '%' + treeNote);
  }
  if (v.health === 0) {
    v.disabled = true; v.speed = 0;
    if (v === driving) { exitVehicle(true); toast('Your vehicle is wrecked.'); }
    if (v.passengers?.length) {
      for (const e of v.passengers) { e.hidden = false; e.root.visible = true; e.root.position.copy(v.group.position); collide(e.root.position, e.radius); e.ped.state = 'panic'; e.ped.panicT = 8; }
      v.passengers = [];
    }
    // A wrecked-by-collision car used to just sit there inert forever. Give it
    // the same charred/burning/towed treatment as an explosion, minus the blast.
    if (!v.exploded) {
      v.exploded = true;
      v.group.traverse(obj => {
        if (!obj.isMesh) return;
        const darken = material => { const m = material.clone(); m.color?.set(0x292727); m.emissive?.set(0); return m; };
        obj.material = Array.isArray(obj.material) ? obj.material.map(darken) : darken(obj.material);
      });
      scorchMark(v.group.position, (v.radius ?? 2) * 2);
      burnFor(at(v.group.position, 0.8), 30, 1.2);
      setTimeout(() => dispatchTowTruck(v), 20000);
    }
  }
}
function hitStreetLamps(v,from,to){if(Math.abs(v.speed)<3)return;for(let i=0;i<lampSpots.length;i++){const p=lampSpots[i];if(lampBroken[i]||Math.abs(p.y-v.group.position.y)>2||p.x<Math.min(from.x,to.x)-v.radius-1||p.x>Math.max(from.x,to.x)+v.radius+1||p.z<Math.min(from.z,to.z)-v.radius-1||p.z>Math.max(from.z,to.z)+v.radius+1)continue;if(segmentDistance(p,from,to)<v.radius+.2){breakLamp(i);v.speed*=.8;if(!v.crashCooldown)damageVehicle(v,Math.min(9,Math.abs(v.speed)*.2),p);}}}
function hitStreetSeats(v, from, to) {
  const speed = Math.abs(v.speed);
  if (speed < 1) return;
  for (const seat of streetSeats) {
    if (seat.broken || Math.abs(v.group.position.y - seat.model.position.y) > 2) continue;
    if (segmentDistance(seat.model.position, from, to) > v.radius + .9) continue;
    const now = performance.now();
    if (now - (seat.impactTimes.get(v) ?? -Infinity) < 1000) continue;
    seat.impactTimes.set(v, now);
    seat.health = Math.max(0, seat.health - impactDamage(speed, .6));
    if (seat.health > 0) continue;
    seat.broken = true;
    const i = colliders.indexOf(seat.collider); if (i >= 0) colliders.splice(i, 1);
    if (sitting && activeSitSpot === seat) { toggleSit(null); hurtPlayer(Math.min(80, impactDamage(speed, .4)), v.group.position, Math.min(15, speed), 'Hit by a car while sitting'); }
    const parts = [...seat.model.children];
    parts.forEach((part, i) => { part.position.y = .08 + i * .015; part.position.x += (i % 2 ? 1 : -1) * .25; part.position.z += (i - 1.5) * .22; part.rotation.set(i % 2 ? Math.PI / 2 : .12, i * .35, .1); });
    v.speed *= .85;
    damageVehicle(v, speed * .15, seat.model.position);
    burst(at(seat.model.position, .4), 10, [0x8d7254, 0x554532], 5, .1, .5, 10, 1);
    if (v === driving) { raiseWanted(30); toast('Street bench broken by the impact.'); }
  }
}
// A vehicle meeting the small things of the world. A tree takes the hit (a heavy or fast vehicle fells it and carries
// on; otherwise the vehicle stops against the trunk). Benches, bins, planters, bollards, signs and railings (anything
// under 3.2 m across and 3.6 m tall) are knocked flat. A chain-link fence gives way over 6 m and does the vehicle no
// harm. Anything bigger stops the vehicle like a wall. Returns true when the vehicle has been stopped.
const SMASH_M4 = new THREE.Matrix4().makeScale(0, 0, 0), smashFrom = new THREE.Vector3();
function vehicleMass(v) { return v.kind === 'tank' || v.kind === 'mech' ? 10 : v.workMachine ? 5 : v.kind === 'bus' || v.kind === 'truck' || v.kind === 'firetruck' ? 3 : v.kind === 'bike' || v.kind === 'motorbike' ? 0.6 : 1.5; }
function smashProp(o) {
  if (o.inst >= 0 && o.mesh.isInstancedMesh) { o.mesh.setMatrixAt(o.inst, SMASH_M4); o.mesh.instanceMatrix.needsUpdate = true; } else o.mesh.visible = false;
  solidProps.remove(o);
  // a post that holds things up (a traffic light's lamps and sign, a street sign) comes down whole, not just its pole
  if (!o.mesh.isInstancedMesh) { let top = o.mesh; while (top.parent && top.parent !== scene) top = top.parent;
    if (top !== o.mesh && top.parent === scene) { const sz = top.userData.fixtureSize ??= (() => { const b = new THREE.Box3().setFromObject(top), s = b.getSize(new THREE.Vector3()); return Math.max(s.x, s.z); })();
      if (sz < 4) { top.visible = false; solidProps.refresh([top], scene, {}); refreshSignals(); } } }
  const m = Array.isArray(o.mesh.material) ? o.mesh.material[0] : o.mesh.material, c = m?.color?.getHex?.() ?? 0x777777;
  burst(new THREE.Vector3(o.x, (o.minY + o.maxY) / 2, o.z), 12, [c, 0x777777, 0x555555], 5, 0.09, 0.45, 9, 1.2);
}
function smashThings(v, prev, p, vel) {
  const speed = Math.hypot(vel.x, vel.z), mass = vehicleMass(v), sign = Math.sign(v.speed) || 1, r = v.radius || 2;
  const stop = (dS, point, opt) => { p.copy(prev); if (!v.crashCooldown) damageVehicle(v, dS, point, opt); v.speed = -sign * Math.min(2, speed * 0.12); return true; };
  // trees
  const t = forest.nearest(p.x, p.z, r * 0.75 + 0.35) || woodland?.nearest(p.x, p.z, r * 0.75 + 0.35);
  if (t && t.hp > 0 && !t.falling) {
    smashFrom.set(t.x, p.y + 0.6, t.z);
    if (speed < 2) { p.copy(prev); v.speed = 0; return true; }
    const hit = v.crashCooldown ? null : (t.wood ? woodland : forest).damage(t, speed * mass, prev.x, prev.z);   // (a car at 100 km/h fells a tree; slower, it takes a few hits)
    if (hit?.fell) { if (!v.crashCooldown) damageVehicle(v, speed * 0.4 * 1.5 / mass, smashFrom, { tree: hit }); v.speed *= mass >= 3 ? 0.85 : 0.6; }
    else return stop(speed, smashFrom, { tree: hit });
  }
  // small things on the ground
  if (solidProps.count) for (const o of solidProps.overlap(p, r * 0.8)) {
    if (o.gone) continue;
    // a thin post of any height (a traffic light, a lamp post, a sign post) is no match for a car: the post goes down, the
    // car only slows a little and is barely marked (as in real life: the pole bends and falls, the car drives on)
    const post = Math.max(o.hx, o.hz) * 2 <= 0.7 && !/statue|monument|pillar|column/i.test(o.name || '');
    const small = post || Math.max(o.hx, o.hz) * 2 <= 3.2 && o.maxY - o.minY <= 3.6 && !/rock|boulder|stone|statue|monument|pillar|column/i.test(o.name || '');
    smashFrom.set(o.x, p.y + 0.5, o.z);
    if (post && speed > 0.8) { smashProp(o); v.speed *= mass >= 3 ? 0.97 : 0.85; if (!v.crashCooldown && speed > 15) damageVehicle(v, speed * 0.12, smashFrom, { tree: null }); if (v === driving && Math.random() < 0.3) raiseWanted(10); }
    else if (post) { p.copy(prev); v.speed = 0; return true; }   // (just touching it at walking pace: it stops you, nothing breaks)
    else if (small && (speed > 2.5 || mass >= 3)) { smashProp(o); v.speed *= mass >= 3 ? 0.97 : 0.9; if (!v.crashCooldown && speed > 8) damageVehicle(v, speed * 0.25, smashFrom, { tree: null }); if (v === driving && Math.random() < 0.3) raiseWanted(10); }
    else if (!small && mass < 10) return stop(speed, smashFrom, { tree: null });
    else if (!small) smashProp(o);   // a tank flattens it anyway
  }
  // chain-link fences: a security fence (soft) stops you without harming the vehicle; the plain ones give way
  for (const c of collidersAround(p.x, p.z, r)) if (c.soft && p.x + r + 0.3 > c.minX && p.x - r - 0.3 < c.maxX && p.z + r + 0.3 > c.minZ && p.z - r - 0.3 < c.maxZ) { p.copy(prev); v.speed = 0; return true; }
  if (speed > 3) for (const c of [...collidersAround(p.x, p.z, r)]) {
    if (!c.wire || p.x + r + 0.3 < c.minX || p.x - r - 0.3 > c.maxX || p.z + r + 0.3 < c.minZ || p.z - r - 0.3 > c.maxZ) continue;
    breakWireFence(c, p.x, p.z); v.speed *= 0.85;
    if (v === driving) toast('You burst through the fence.');
  }
  return false;
}
function resolveRoadMovement(v, start, dt) {
  if (!solidVehicle(v)||v.bridgeFlight) return;
  const p = v.group.position, destination = p.clone();
  const steps = Math.max(1, Math.ceil(start.distanceTo(destination) / 0.3));
  const velocity = vehicleVelocity(v);
  p.copy(start);
  for (let i = 1; i <= steps; i++) {
    const previous = p.clone();
    p.lerpVectors(start, destination, i / steps);
    hitStreetSeats(v, previous, p);
    if (smashThings(v, previous, p, velocity)) break;   // trees, benches, bins, signs, wire fences
    const attempted = p.clone();
    let hitWall = collide(p, v.radius);
    // a long vehicle (a bus, a lorry, a tow truck) isn't a circle: its nose (or tail, reversing) reaches past the
    // circle round its middle, so that end is checked as well (it used to sink up to 2 m into a wall)
    const reach = (v.length || 4.2) / 2 - v.radius;
    if (!hitWall && reach > 0.3) { const dir = Math.sign(v.speed) || 1, q = p.clone().add(new THREE.Vector3(Math.sin(v.group.rotation.y) * reach * dir, 0, Math.cos(v.group.rotation.y) * reach * dir)), q0 = q.clone(); if (collide(q, v.radius)) { hitWall = true; p.x += q.x - q0.x; p.z += q.z - q0.z; } }
    if (hitWall) {
      const normal = p.clone().sub(attempted).setY(0).normalize();
      const normalSpeed = Math.max(0, -(velocity.x * normal.x + velocity.z * normal.z));
      if (normalSpeed > 0) {
        if(v.slideVelocity){v.slideVelocity.x+=normal.x*normalSpeed;v.slideVelocity.z+=normal.z*normalSpeed;}
        if (!v.crashCooldown) damageVehicle(v, normalSpeed * 1.08, p);
        const tangent = { x: velocity.x + normal.x * normalSpeed, z: velocity.z + normal.z * normalSpeed };
        const h = v.group.rotation.y;
        v.speed = (tangent.x * Math.sin(h) + tangent.z * Math.cos(h)) - Math.sign(v.speed) * normalSpeed * 0.08;
      }
      break;
    }
  }
  hitStreetLamps(v,start,p);
  const speed = Math.hypot(velocity.x, velocity.z);
  for (const e of enemies) {
    if (!e.alive || e.hidden || e.carCd > 0 || speed < 2 || Math.abs(e.root.position.y - p.y) > 2) continue;
    if (segmentDistance(e.root.position, start, p) > v.radius * 0.65 + e.radius) continue;
    const relativeSpeed = Math.hypot(velocity.x - e.vel.x, velocity.z - e.vel.z);
    e.carCd = 1.2;
    applyHit(e, { dmg: impactDamage(relativeSpeed, 0.65), from: e.root.position.clone().sub(new THREE.Vector3(velocity.x, 0, velocity.z)), kb: Math.min(22, relativeSpeed * 0.8), up: Math.min(6, relativeSpeed * 0.2), stun: Math.min(3, relativeSpeed * 0.12), heavy: true, impact: 0.4, police: v !== driving, fromPlayer: v === driving, lethal: relativeSpeed >= 12 });   // (above about 43 km/h a pedestrian hit is usually fatal)
    if (v !== driving && e.kind === 'npc') dispatchPoliceArrest(v, 'hit a pedestrian');
    v.speed *= 0.92;
    if (v === driving && e.kind === 'npc') raiseWanted(60);
  }
  for (const other of vehicles) {
    if (other === v || !solidVehicle(other) || other.bridgeFlight || Math.abs(other.group.position.y-p.y)>2) continue;
    const min = (v.radius + other.radius) * 0.75;
    if (segmentDistance(other.group.position, start, p) >= min) continue;
    let normal = (p.distanceTo(other.group.position) < min ? p : start).clone().sub(other.group.position).setY(0);
    if (normal.lengthSq() < 0.001) normal = start.clone().sub(other.group.position).setY(0);
    if (normal.lengthSq() < 0.001) normal.set(1, 0, 0);
    normal.normalize();
    const av = vehicleVelocity(v), bv = vehicleVelocity(other);
    const hit = collisionImpulse(av, bv, normal, collisionMass(v), collisionMass(other));
    p.copy(other.group.position).addScaledVector(normal, min + 0.01);
    if (hit.impulse > 0) {
      v.speed += hit.aDelta * (normal.x * Math.sin(v.group.rotation.y) + normal.z * Math.cos(v.group.rotation.y));
      other.speed -= hit.bDelta * (normal.x * Math.sin(other.group.rotation.y) + normal.z * Math.cos(other.group.rotation.y));
      if(v.slideVelocity){v.slideVelocity.x+=normal.x*hit.aDelta;v.slideVelocity.z+=normal.z*hit.aDelta;}
      if(other.slideVelocity){other.slideVelocity.x-=normal.x*hit.bDelta;other.slideVelocity.z-=normal.z*hit.bDelta;}
      if (!v.crashCooldown) damageVehicle(v, hit.aDelta, p);
      if (!other.crashCooldown) damageVehicle(other, hit.bDelta, other.group.position);
      if (other.ai) other.ai.stopTimer = 2;
    }
  }
}
function resolveRailCollision(v,start){
 if(!(isRoadVehicle(v)||v.kind==='bicycle'||v.kind==='tank'||v.kind==='mech'||v.workMachine)||v.bridgeFlight||!transport)return;
 for(const rail of transport.services){
 const p=v.group.position,r=rail.g.position,half=rail.name==='Train'?16:9;
 if(Math.abs(p.y-r.y)>2)continue;
 const steps=Math.max(1,Math.ceil(start.distanceTo(p)/.3));
 for(let i=0;i<=steps;i++){
 const q=start.clone().lerp(p,i/steps),dx=q.x-r.x,dz=q.z-r.z;
 if(Math.abs(dx)>half+v.radius||Math.abs(dz)>1.5+v.radius)continue;
 const side=Math.sign(dz)||Math.sign(start.z-r.z)||1;
 const vel=vehicleVelocity(v),relative=Math.hypot(vel.x-(rail.velocityX||0),vel.z);
 p.copy(q);p.z=r.z+side*(1.5+v.radius+.05);
 if(!v.crashCooldown)damageVehicle(v,relative,p);
 v.speed=0;if(v.ai)v.ai.stopTimer=3;if(v.kind!=='police'){rail.collisionStop=3;rail.speed=0;}return;
 }
 }
}
// Manual/automatic transmission: in manual, top speed is capped by the current
// gear until you shift up (Z) or down (X); N toggles between the two.
const GEAR_RATIOS = [0.22, 0.42, 0.62, 0.82, 1.0];
let transmissionAuto = controlPrefs.drivingMode==='automatic', gear = 1;
function shiftGear(direction){if(inCar&&isRoadVehicle(driving))carControls.shift(direction);}
function updateBridgeFlight(v,dt){const f=v.bridgeFlight,previousY=f.y;advanceBridgeJump(f,dt);v.group.position.set(f.x,f.y,f.z);v.group.rotation.x=-Math.atan2(f.vy,Math.hypot(f.vx,f.vz))*Math.sign(v.speed||1);
 const onBridge=Math.abs(f.x-BRIDGE_X)<BRIDGE_HALF_W&&f.z>BRIDGE_Z0&&f.z<BRIDGE_Z1;
 const surface=onBridge?liftBridgeSurface(f.z,bridgeLiftAngle,BRIDGE_Y,GAP0,GAP1):null;
 const floor=surface?.height??(onBridge?-2:groundY(f.x,f.z,f.y));
 if(floor>-.5&&f.y<=floor&&f.vy<=0){const impact=Math.max(0,-(f.vy-f.vz*(surface?.slope||0))/Math.hypot(1,surface?.slope||0));v.group.position.y=floor;v.bridgeFlight=null;v.group.rotation.x=0;damageVehicle(v,impact,v.group.position);if(v===driving)toast('Landed: impact '+impact.toFixed(1)+' m/s.');}
 else if(surface?.height!=null&&f.y<surface.height-.8&&previousY<surface.height&&f.z>=GAP0&&f.z<=GAP1){damageVehicle(v,Math.hypot(f.vx,f.vz),v.group.position);f.vx*=.3;f.vz*=.3;}
 if(f.y<-.4){v.bridgeFlight=null;v.disabled=true;v.health=0;v.speed=0;v.group.rotation.x=0;if(v===driving){exitVehicle(true);toast('The jump did not clear the bridge. Swim to shore.');}}
}
function driveVehicle(v, dt) {
  const roadStartPosition=v.group.position.clone();
  const roadStartZ=v.group.position.z;
  if(v.bridgeFlight){updateBridgeFlight(v,dt);return;}
  if(isRoadVehicle(v)&&isSeaWater(v.group.position.x,v.group.position.z,v.group.position.y)){v.disabled=true;v.health=0;v.speed=0;if(v===driving){exitVehicle(true);toast('Vehicle submerged. Swim to shore.');}return;}
  if (v.kind === 'plane') return flyPlane(v, dt);
  const mine = v === driving;
  const icy = isRoadVehicle(v) && weatherState === 'snow';   // less grip: slower to slow down, looser steering — cars can slide
  if (mine) {
    if (isRoadVehicle(v)) conditions?.wear(v, Math.abs(v.speed) * dt);
    if (isRoadVehicle(v)) v.speed += carControls.drive(v, dt, keys, (v.kind === 'bus' ? 9 : 18) * conditionFactors(v.health).power * (v.stats?.accel || 1));   // gears / selector decide what W and S do
    else { if (keys.KeyW) v.speed += 18 * conditionFactors(v.health).power * (v.stats?.accel || 1) * dt; if (keys.KeyS) v.speed -= 24 * (v.stats?.brake || 1) * dt; }
    const steer = (keys.KeyA ? 1 : 0) - (keys.KeyD ? 1 : 0);
    v.group.rotation.y += steer * (v.kind === 'bus' ? 1.1 : 1.8) * (icy ? 0.5 : 1) *conditionFactors(v.health).steering* (v.stats?.handling || 1) * dt * Math.min(1, Math.abs(v.speed) / 8) * Math.sign(v.speed);
  }
  v.speed *= Math.max(0, 1 - (mine && (keys.KeyW || keys.KeyS) ? 0.3 : 1.5) * (icy ? 0.3 : 1) * dt);
  const condition=conditionFactors(v.health);if(mine&&isRoadVehicle(v))v.group.rotation.y+=condition.drift*Math.sin(performance.now()*.002)*dt*Math.min(1,Math.abs(v.speed)/8);
  const topSpeed = mine && isRoadVehicle(v) ? carControls.topSpeed(v) : v.maxSpeed;
  { const lim = topSpeed*(isRoadVehicle(v)?condition.topSpeed:1);
    // Over the limit for this gear (a lower gear, or N/P/R): slow down smoothly instead of snapping.
    if (mine && isRoadVehicle(v)) { if (v.speed > lim) v.speed = Math.max(lim, v.speed - 22 * dt); v.speed = Math.max(v.speed, -8); }
    else v.speed = clamp(v.speed, -8, lim); }
  const h = v.group.rotation.y, p = v.group.position;
  const drifting=mine&&!transmissionAuto&&isRoadVehicle(v)&&keys.Space&&Math.abs(v.speed)>8;
  v.slideVelocity=driftVelocity(v.slideVelocity,h,v.speed,drifting,dt);
  p.x+=v.slideVelocity.x*dt;p.z+=v.slideVelocity.z*dt;
  if(drifting){v.speed*=Math.exp(-.45*dt);if(Math.random()<.15)spawnParticle(at(p,.15),new THREE.Vector3(0,.3,0),0xa4a8aa,.3,.5,0);}
  if (v.kind === 'boat') {   // stays on the water and bobs on the waves
    const nx = clamp(p.x, -290, 290), nz = clamp(p.z, SEA_Z + 2, 890);
    if (nx !== p.x || nz !== p.z) v.speed *= -0.3;
    p.x = nx; p.z = nz;
    if(!shipCanAdvance({x:roadStartPosition.x,z:roadStartPosition.z,length:5},p.x,BRIDGE_X,GAP0,GAP1,bridgeLiftAngle)||!waterFootprint(p.x,p.z,h,5,2.2,navigableSea)){p.copy(roadStartPosition);v.speed=0;}
    p.y = 0.05 + Math.sin(performance.now() / 400) * 0.08;
    v.group.rotation.x = -Math.min(0.15, Math.abs(v.speed) * 0.006);
    if (mine && Math.abs(v.speed) > 4) spawnParticle(p.clone().add(new THREE.Vector3(-Math.sin(h) * 2.8, 0.2, -Math.cos(h) * 2.8)), randUnit().multiplyScalar(1.5).setY(1.5), 0xffffff, 0.2, 0.6, 4);
    return;
  }
  const previousZ=roadStartZ;
  if(Math.abs(p.x-BRIDGE_X)<BRIDGE_HALF_W&&bridgeLiftAngle>.08){
    const surface=liftBridgeSurface(previousZ,bridgeLiftAngle,BRIDGE_Y,GAP0,GAP1);
    const forward=Math.cos(h)*v.speed;
    const edge=forward>0?surface.edgeNorth:surface.edgeSouth;
    if(edge!=null&&((forward>0&&previousZ<=edge&&p.z>edge)||(forward<0&&previousZ>=edge&&p.z<edge))){
      const launch=liftBridgeSurface(edge+(forward>0?-.0001:.0001),bridgeLiftAngle,BRIDGE_Y,GAP0,GAP1);
      p.z=edge;p.y=launch.height;v.bridgeFlight=launchBridgeJump(v.speed,bridgeLiftAngle,h,p.x,p.y,p.z);v.previousBridgeZ=p.z;updateBridgeFlight(v,dt);return;
    }
    const current=liftBridgeSurface(p.z,bridgeLiftAngle,BRIDGE_Y,GAP0,GAP1);
    if(current.height!=null&&current.side){v.speed-=Math.sign(v.speed)*VEHICLE_GRAVITY*Math.sin(bridgeLiftAngle)*Math.sign(forward*current.slope)*dt;v.group.rotation.x=-Math.atan(current.slope)*Math.sign(Math.cos(h)||1);}
  }else v.group.rotation.x=0;
  p.y=lerp(p.y,groundY(p.x,p.z,p.y),1-Math.exp(-20*dt));v.previousBridgeZ=p.z;
  for (const w of v.wheels) w.rotation.x += v.speed * dt / 0.4;
}

// Is something in front of this traffic vehicle (another car, you, a pedestrian crossing)?
function trafficBlocked(v, pos, dir, left) {
  const look = 6 + v.length / 2 + v.speed * 0.4;
  const test = o => {
    const rx = o.x - pos.x, rz = o.z - pos.z;
    const ahead = rx * dir.x + rz * dir.z, lat = Math.abs(rx * left.x + rz * left.z);
    return ahead > 0.5 && ahead < look && lat < 1.8;
  };
  for (const o of vehicles) if (o !== v && test(o.group.position)) return true;
  if (!inCar && test(player.position)) return true;
  for (const e of peds) if (e.alive && !e.hidden && test(e.root.position)) return true;
  return false;
}

function roadTravelLimit(p,dir,distance,v){
 let allowed=junctionControl.limitTravel(p,dir,distance,{kind:v.kind==='bicycle'?'bicycle':'car',length:v.length});
 const left={x:dir.z,z:-dir.x};
 for(const other of (v.ai?.ignoreT>0?[]:vehicles)){
  if(other===v||other.disabled||other.displayCar||Math.abs(other.group.position.y-p.y)>2)continue;
  const dx=other.group.position.x-p.x,dz=other.group.position.z-p.z,ahead=dx*dir.x+dz*dir.z,lateral=Math.abs(dx*left.x+dz*left.z);
  if(ahead>0&&lateral<((v.width||2)+(other.width||2))/2+.2)allowed=Math.min(allowed,Math.max(0,ahead-(v.length+other.length)/2-1.5));
 }
 // the level crossing at (0, 155): with the barriers down, traffic waits at its stop line
 if(xing.down&&!xing.removed&&Math.abs(dir.z)>=.7&&Math.abs(p.x-XING.x)<XING.half){const line=dir.z>0?XING.stopS:XING.stopN,gap=(line-p.z)*Math.sign(dir.z);if(gap>-1)allowed=Math.min(allowed,Math.max(0,gap-v.length/2));}
 for(const rail of transport?.services||[]){
  const r=rail.g.position;if(Math.abs(r.y-p.y)>2||Math.abs(dir.z)<.7)continue;
  if(Math.abs(p.x-r.x)<(rail.length||18)/2+(v.width||2)/2+2){const gap=(r.z-p.z)*Math.sign(dir.z);if(gap>0)allowed=Math.min(allowed,Math.max(0,gap-1.6-v.length/2-1));}
 }
 return Math.max(0,allowed);
}

// Drive a vehicle along a road route (points from roadRouter): steer for the next point, slow for corners and at
// the end, and keep a gap behind whatever's ahead. With obeyLights it also stops at red lights (a tow truck);
// without (a police car on blue lights) it only keeps clear of other vehicles. Returns true once it's there.
function followRoute(v, R, dt, top, obeyLights) {
  const p = v.group.position;
  // on to the next point once it's close; for a sharp turn, only once it's right at the corner (so it doesn't cut it)
  const sharpAt = i => { const a = R.pts[i], b = R.pts[i + 1], c = R.pts[i - 1] || p; if (!b) return false; return Math.abs(angleDiff(Math.atan2(a.x - c.x, a.z - c.z), Math.atan2(b.x - a.x, b.z - a.z))) > 0.8; };
  while (R.i < R.pts.length && distXZ(p, R.pts[R.i]) < (sharpAt(R.i) ? 1.8 : 3.5)) R.i++;
  { const fx = Math.sin(v.group.rotation.y), fz = Math.cos(v.group.rotation.y);   // already past it (it's behind, close by): on to the next, rather than circling back for it
    while (R.i < R.pts.length - 1) { const q = R.pts[R.i], dx = q.x - p.x, dz = q.z - p.z; if (dx * dx + dz * dz < 36 && dx * fx + dz * fz < 0) R.i++; else break; } }
  if (R.i >= R.pts.length) { v.speed = lerp(v.speed || 0, 0, 1 - Math.exp(-4 * dt)); return true; }
  const q = R.pts[R.i], want = Math.atan2(q.x - p.x, q.z - p.z), turnRate = 1.4 + 6 / Math.max(4, Math.abs(v.speed || 0));
  v.group.rotation.y += clamp(angleDiff(v.group.rotation.y, want), -turnRate * dt, turnRate * dt);
  let left = distXZ(p, q); for (let k = R.i + 1; k < R.pts.length; k++) left += R.pts[k].distanceTo(R.pts[k - 1]);
  let desired = top;
  if (R.i + 1 < R.pts.length) { const r = R.pts[R.i + 1], bend = Math.abs(angleDiff(want, Math.atan2(r.x - q.x, r.z - q.z))); if (bend > 0.5) desired = Math.min(desired, Math.sqrt(2.5 * distXZ(p, q)) + (bend > 1.2 ? 3 : 5)); }   // a corner coming up: slow for it (more for a sharp one)
  if (Math.abs(angleDiff(v.group.rotation.y, want)) > 0.5) desired = Math.min(desired, 5);   // still turning into the new road
  if (sharpAt(R.i) && distXZ(p, q) < 6) desired = Math.min(desired, 3.5);   // right at a sharp corner: slow enough to make the turn
  desired = Math.min(desired, Math.sqrt(6 * left + 1));
  const f = fwdOf(v.group);
  // red lights: it waits (if it's been waiting more than 25 s, the lights have failed it — it goes, carefully)
  let atRed = false;
  if (R.goAnyway > 0) { R.goAnyway -= dt; desired = Math.min(desired, 5); }
  else if (obeyLights) { const lim = junctionControl.limitTravel(p, f, 40, { kind: 'car', length: v.length }); if (lim < 1) atRed = true; desired = Math.min(desired, Math.sqrt(8 * lim)); }
  R.wait = atRed ? (R.wait || 0) + dt : 0;
  if (R.wait > 25) { R.wait = 0; R.goAnyway = 4; }
  // keep a gap behind whatever's ahead in this lane (oncoming traffic only matters if it's dead ahead). If it's made
  // under 2 m of progress in 5 s for any other reason (a parked or stalled car, two vehicles each waiting for the
  // other, wedged on a kerb), it edges past whatever's in the way
  if (R.bypass > 0) R.bypass -= dt;
  R.chkT = (R.chkT || 0) + dt; if (!R.chkP || atRed) { R.chkP = { x: p.x, z: p.z }; R.chkT = 0; }
  if (R.chkT > 5) { if (Math.hypot(p.x - R.chkP.x, p.z - R.chkP.z) < 2 && !(R.bypass > 0)) { R.bypass = 3; R.ghost = 3; } R.chkT = 0; R.chkP = { x: p.x, z: p.z }; }
  if (R.bypass > 0) desired = Math.max(desired, 4);
  if (!(R.bypass > 0)) { const lf = { x: f.z, z: -f.x }; for (const o of vehicles) { if (o === v || o.disabled || o.displayCar || o.carriedBy || Math.abs(o.group.position.y - p.y) > 2) continue; const dx = o.group.position.x - p.x, dz = o.group.position.z - p.z, ahead = dx * f.x + dz * f.z; if (ahead <= 0 || ahead > 40) continue; const same = Math.sin(o.group.rotation.y) * f.x + Math.cos(o.group.rotation.y) * f.z > 0.3 || (o.speed || 0) < 0.5, lat = Math.abs(dx * lf.x + dz * lf.z); if (lat < (same ? ((v.width || 2) + (o.width || 2)) / 2 + 0.3 : 1.0)) desired = Math.min(desired, Math.sqrt(8 * Math.max(0, ahead - ((v.length || 4.5) + (o.length || 4.5)) / 2 - 1.5))); } }
  v.speed = lerp(v.speed || 0, desired, 1 - Math.exp(-(desired < (v.speed || 0) ? 4 : 1.5) * dt));
  const ox = p.x, oz = p.z;
  p.addScaledVector(f, v.speed * dt);
  // about to scrape a wall or a building's corner (it cut a corner, or overshot one): it stops short and turns
  // straight for the next point instead
  // (if that keeps happening for 3 s, the way really is that tight: it squeezes through)
  if (R.ghost > 0) R.ghost -= dt;
  else if (!blockedAt(ox, oz, 1, p.y) && blockedAt(p.x, p.z, 1, p.y)) { p.x = ox; p.z = oz; v.group.rotation.y = want; v.speed *= 0.3; R.scrape = (R.scrape || 0) + dt; if (R.scrape > 3) { R.scrape = 0; R.ghost = 2; } }
  p.y = groundY(p.x, p.z, p.y);
  for (const w of v.wheels || []) w.rotation.x += v.speed * dt / 0.4;
  return false;
}
// A police car sent after you drives there along the roads (lights and siren on), re-planning as you move.
function policeRespond(v, dt) {
  const ai = v.ai, goal = ai.dispatch?.station === 'patrol' ? policeLastSeen : policeTarget();
  ai.routeAge = (ai.routeAge || 0) + dt;
  const end = ai.route?.pts[ai.route.pts.length - 1], done = ai.route && ai.route.i >= ai.route.pts.length;
  if (!ai.route || (ai.routeAge > 6 && end && distXZ(end, goal) > 50) || (done && ai.routeAge > 3)) { const pts = roadRouter(v.group.position, goal); ai.route = { pts: pts || [goal.clone()], i: 0 }; ai.routeAge = 0; }
  followRoute(v, ai.route, dt, 17, false);
}
// After a chase, a patrol car drives back to its beat on the town grid (it used to jump straight there).
function policeRejoin(v, dt) {
  const ai = v.ai, node = nearestNode(v.group.position), np = nodePos(...node);
  if (!ai.rejoinRoute) { const pts = distXZ(v.group.position, np) > 6 ? roadRouter(v.group.position, np) : null; ai.rejoinRoute = { pts: pts ? [...pts, np] : [np], i: 0 }; }
  if (!followRoute(v, ai.rejoinRoute, dt, 11, true)) return false;
  ai.rejoinRoute = null; ai.rejoin = false; ai.from = node; ai.prev = null; ai.to = nextNode(node, null); ai.s = 0;
  return true;
}
function trafficDrive(v, dt) {
  const ai = v.ai;
  let f = laneFrame(ai);
  let desired = (ai.dispatch ? 17 : ai.cruise)*conditionFactors(v.health).topSpeed;   // (sent to a call: lights and siren, faster)
  ai.ignoreT -= dt;
  // Gridlock: cars in a junction each waiting for another (or behind one that's stalled) used to sit there for ever.
  // Held up for 6 s with no red light in the way, it edges on through for a couple of seconds.
  ai.heldT = (v.speed < 0.3 && junctionControl.limitTravel(f.pos, f.dir, 20, { kind: v.kind === 'bicycle' ? 'bicycle' : 'car', length: v.length }) > 3) ? (ai.heldT || 0) + dt : 0;
  if (ai.heldT > 6) { ai.heldT = 0; ai.ignoreT = 2.5; }
  if (ai.stopTimer > 0) { ai.stopTimer -= dt; desired = 0; }
  else if (ai.ignoreT <= 0 && trafficBlocked(v, v.group.position, f.dir, f.left)) {
    desired = 0;
    ai.blockedT += dt;
  } else ai.blockedT = 0;
  const limit=roadTravelLimit(f.pos,f.dir,100,v);desired=Math.min(desired,Math.sqrt(8*limit));
  v.speed = lerp(v.speed, desired, 1 - Math.exp(-(desired < v.speed ? 5 : 1.2) * dt));
  const travel=Math.min(v.speed*dt,roadTravelLimit(f.pos,f.dir,v.speed*dt,v));
  ai.s += travel;if(travel<v.speed*dt-.0001)v.speed=0;

  if (v.kind === 'bus' && !ai.stopped && BUS_STOP_SEGS.includes(ai.routeIdx) && ai.s >= 20) {
    ai.stopped = true;
    ai.stopTimer = 5;
    busArrive(v, busStops.find(b => b.seg === ai.routeIdx));
  }
  if (ai.s >= 40) {   // reached the junction: pick where to go next
    ai.s -= 40;
    ai.prev = ai.from; ai.from = ai.to; ai.stopped = false;
    if (ai.route) { ai.routeIdx = (ai.routeIdx + 1) % ai.route.length; ai.to = ai.route[(ai.routeIdx + 1) % ai.route.length]; }
    else if (ai.dispatch) { const goal = nearestNode(policeTarget()); if (ai.from[0] === goal[0] && ai.from[1] === goal[1]) { ai.dispatch = null; ai.alerted = true; } ai.to = towardNode(ai.from, ai.prev, goal); }
    else ai.to = nextNode(ai.from, ai.prev);
    f = laneFrame(ai);
  } else f = laneFrame(ai);

  const p = v.group.position, k = 1 - Math.exp(-6 * dt);   // smoothing makes the turns look natural
  p.x = lerp(p.x, f.pos.x, k);
  p.z = lerp(p.z, f.pos.z, k);
  p.y = groundY(p.x,p.z,p.y);
  v.group.rotation.y = lerpAngle(v.group.rotation.y, Math.atan2(f.dir.x, f.dir.z), 1 - Math.exp(-5 * dt));
  for (const w of v.wheels) w.rotation.x += v.speed * dt / 0.4;
}

function policeCanSee(v, target) {
  if (distXZ(v.group.position, target) > 70) return false;
  const from = v.group.position;
  for (const c of colliders) {
    let enter = 0, exit = 1;
    for (const [axis, low, high] of [['x', c.minX, c.maxX], ['z', c.minZ, c.maxZ]]) {
      const direction = target[axis] - from[axis];
      if (Math.abs(direction) < 1e-8) { if (from[axis] < low || from[axis] > high) { enter = 2; break; } }
      else { const a = (low - from[axis]) / direction, b = (high - from[axis]) / direction; enter = Math.max(enter, Math.min(a, b)); exit = Math.min(exit, Math.max(a, b)); }
    }
    if (enter <= exit && exit > 0.001 && enter < 0.999) return false;
  }
  return true;
}
// A police car only comes after you when it knows where you are: it saw you, it's close by, or it was sent from a
// station and has driven there along the streets. Nobody appears out of nowhere.
function policeEngaged(v) {
  const t = policeTarget(), d = distXZ(v.group.position, t);
  if (v.ai.alerted) { if (d > 170 && !policeCanSee(v, t)) { v.ai.alerted = false; v.ai.dispatch = { station: 'patrol' }; v.ai.route = null; return false; } return true; }   // lost you: back to the streets to find you again
  if (d < 55 || (d < 140 && policeCanSee(v, t))) { v.ai.alerted = true; v.ai.dispatch = null; return true; }
  return false;
}
// Backup comes from the nearest police station: a car parked there if it has one, otherwise one out of its garage.
// It follows the roads to you, so it takes a while (the further the station, the longer).
function requestPoliceBackup() {
  if (pursuitBackupCooldown > 0) return;
  const target = policeTarget();
  if (vehicles.filter(v => v.kind === 'police' && v.ai && !v.disabled && (v.ai.alerted || v.ai.dispatch)).length >= 3) return;
  const st = civicBuildings.filter(b => b.type === 'police' && b.alive !== false).sort((a, b) => distXZ(a, target) - distXZ(b, target))[0];
  if (!st) return;
  let unit = vehicles.find(v => v.kind === 'police' && v.ai?.parked && !v.disabled && distXZ(v.group.position, st) < 45);   // the station's own car
  const fromGarage = !unit;
  if (!unit) { if (vehicles.filter(v => v.kind === 'police' && !v.ai?.parked).length >= 8) return; unit = spawnTraffic('police', 0xf5f6fa); }
  // it drives over along the roads: out of the station's garage (or from its parking space) onto the street outside
  const path = roadRouter(fromGarage ? new THREE.Vector3(st.x, 0, st.z) : unit.group.position, target);
  if (fromGarage) { const s0 = path?.[0] || new THREE.Vector3(st.x, 0, st.z); unit.group.position.set(s0.x, groundY(s0.x, s0.z), s0.z); if (path?.[1]) unit.group.rotation.y = Math.atan2(path[1].x - s0.x, path[1].z - s0.z); unit.speed = 0; }
  Object.assign(unit.ai, { parked: false, chasing: false, alerted: false, rejoin: false, rejoinRoute: null, homeRoute: null, dispatch: { station: st.name }, route: path ? { pts: path, i: 0 } : null, routeAge: 0 });
  let len = 0; if (path) for (let i = 1; i < path.length; i++) len += path[i].distanceTo(path[i - 1]); else len = distXZ(st, target) * 1.3;
  const eta = Math.max(10, Math.round(len / 15));
  toast(`🚓 ${st.name} has sent a car after you. It's driving over (about ${eta} s).`);
  pursuitBackupCooldown = 25;
}
function updatePursuit(dt) {
  if(wanted>0&&transitArrestTarget(transport))wanted=Math.max(wanted,30);
  pursuitBackupCooldown = Math.max(0, pursuitBackupCooldown - dt);
  // a reported stolen car: any patrol that sees its plate comes after it, even once the first chase is over
  if (inCar && driving?.theft?.state === 'reported' && wanted <= 0 && !dungeon) {
    const at = driving.group.position;
    if (vehicles.some(v => v !== driving && v.kind === 'police' && v.ai && !v.disabled && distXZ(v.group.position, at) < 35 && policeCanSee(v, at))) { raiseWanted(60); toast('🚔 A patrol has recognised the plates of the car you stole.'); }
  }
  if (wanted <= 0) { for (const v of vehicles) if (v.kind === 'police' && v.ai && (v.ai.alerted || v.ai.dispatch)) { v.ai.alerted = false; v.ai.dispatch = null; v.ai.route = null; if (!v.stationHome) v.ai.rejoin = true; } return; }
  const target = inCar && driving ? driving.group.position : player.position;
  const seen = !dungeon && !inCivicInterior && !sewers?.underground && !metro?.underground && vehicles.some(v => v.kind === 'police' && v.ai && !v.disabled && policeCanSee(v, target));
  if (seen) { policeLastSeen.copy(target); wanted = Math.max(wanted, 30); }
  else wanted = Math.max(0, wanted - dt);
  if (!dungeon && !inCivicInterior && !sewers?.underground && !metro?.underground) requestPoliceBackup();
}
// Police catching you on foot is an arrest, not a kill: they're after cuffing
// you, not your health bar. Clears the pursuit, costs you a fine (capped at
// whatever gold you actually have), and hauls you to the nearest station.
// ---- the Military Police ----
// A crime on a military base (or taking one of its tanks or mechs) is the military's business, not the city police's.
// Military Police come out of the base gate on foot and arrest you; you're held at the base guardhouse and fined.
// Get far enough away and they give up.
let MP_SITES_ = null; const mpSites = () => MP_SITES_ ||= [{ name: 'Westhaven Defence Force base', r: { x0: MIL_BASE.x0, x1: MIL_BASE.x1, z0: MIL_BASE.z0, z1: MIL_BASE.z1 }, gate: [MIL_BASE.x0 + 3, MIL_BASE.gateZ] },
  { name: 'Westhaven Naval Base', r: { x0: NAVY_BASE.x0, x1: NAVY_BASE.x1, z0: NAVY_BASE.z0, z1: NAVY_BASE.z1 }, gate: [NAVY_BASE.gateX, NAVY_BASE.z0 + 3] }];   // (made when first needed)
function militarySiteAt(x, z) { return mpSites().find(s => x > s.r.x0 - 4 && x < s.r.x1 + 4 && z > s.r.z0 - 4 && z < s.r.z1 + 4) || null; }
const mps = []; let mpSite = null, mpLost = 0;
function militaryCrime(reason) {
  const p = inCar && driving ? driving.group.position : player.position;
  mpSite = militarySiteAt(p.x, p.z) || mpSites().slice().sort((a, b) => Math.hypot(a.gate[0] - p.x, a.gate[1] - p.z) - Math.hypot(b.gate[0] - p.x, b.gate[1] - p.z))[0];
  militaryAlert = Math.max(militaryAlert, 90); mpLost = 0;
  if (mps.length) return;
  toast(`🪖 Military Police: ${reason}. Stay where you are.`);
  for (let i = 0; i < 2; i++) {
    const h = makeHumanoid({ outfit: 0x3b4330, pants: 0x2a2f22, hair: 0x1a1410 });
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.5 })); helm.position.y = 1.92; h.rig.add(helm);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.2), new THREE.MeshStandardMaterial({ color: 0xc0392b })); band.position.set(0, -0.15, 0); h.armL.pivot.add(band);
    const g = new THREE.Vector3(mpSite.gate[0], 0, mpSite.gate[1]), dir = g.clone().sub(p).setY(0), dist = dir.length(); dir.normalize();
    const from = dist > 60 ? p.clone().addScaledVector(dir, 55) : g;   // (out of the guard post nearest you, on your side of the base)
    h.root.position.set(from.x + i * 1.5, 0, from.z + i); h.root.position.y = groundY(h.root.position.x, h.root.position.z, 0); scene.add(h.root); mps.push(h);
  }
}
function standDownMPs() { for (const h of mps) scene.remove(h.root); mps.length = 0; }
function militaryArrest() {
  const site = mpSite || mpSites()[0], fine = Math.min(Math.floor(stats.gold), 300);
  stats.gold -= fine; standDownMPs(); militaryAlert = 0; wanted = 0; pursuitBackupCooldown = 0;
  if (inCar) exitVehicle(true);
  player.position.set(site.gate[0] + (site === mpSites()[0] ? -8 : 0), 0, site.gate[1] + (site === mpSites()[0] ? 0 : -8)); player.position.y = groundY(player.position.x, player.position.z); vy = 0; pvel.set(0, 0, 0);
  careers?.convict?.('Arrested by the Military Police');
  toast(`🪖 Arrested by the Military Police. Held at the ${site.name} guardhouse${fine ? ` and fined ${fine} gold` : ''}, then walked out of the gate.`);
}
function updateMilitaryPolice(dt) {
  if (!mps.length) return;
  const t = inCar && driving ? driving.group.position : player.position; let nearest = Infinity;
  for (const h of mps) {
    const p = h.root.position, dx = t.x - p.x, dz = t.z - p.z, d = Math.hypot(dx, dz); nearest = Math.min(nearest, d);
    if (d > 1.2) { const k = Math.min(d - 1.2, 8.5 * dt) / d; p.x += dx * k; p.z += dz * k; collide(p, 0.35); }
    p.y = groundY(p.x, p.z, p.y); h.root.rotation.y = Math.atan2(dx, dz); animateHumanoid(h, null, d > 1.3, false, true, dt);
  }
  if (nearest < 1.8 && (!inCar || Math.abs(driving.speed) < 2)) return militaryArrest();
  mpLost = nearest > 140 && !militarySiteAt(t.x, t.z) ? mpLost + dt : 0;
  if (mpLost > 25) { standDownMPs(); militaryAlert = 0; toast('🪖 The Military Police lost you.'); }
}
// Firing from a tank (its main gun) or a mech (autocannons): where the camera looks.
let vehGunCd = 0;
function vehicleFire() {
  const v = driving; if (!v || vehGunCd > performance.now()) return;
  const tank = v.kind === 'tank', cam = new THREE.Vector3(); camera.getWorldDirection(cam);
  const flat = cam.clone().setY(0).normalize(), from = v.group.position.clone().add(new THREE.Vector3(0, tank ? 1.6 : 6.6, 0)).addScaledVector(flat, tank ? 3.6 : 2.4);
  const dir = camera.position.clone().addScaledVector(cam, 90).sub(from).normalize();
  vehGunCd = performance.now() + (tank ? 1600 : 220); lastPlayerGunshot = performance.now();
  fireProjectile({ from, dir, speed: tank ? 75 : 95, range: tank ? 140 : 90, color: tank ? 0xff7a1f : 0xffd23f, size: tank ? 0.35 : 0.14,
    explode: tank ? { r: 4.5, dmg: 55, kb: 14, up: 7, stun: 1 } : { r: 1.3, dmg: 9, kb: 2, up: 0.5, stun: 0.2 } });
  shake = Math.max(shake, tank ? 0.35 : 0.06);
  if (v.militaryHome && !v.militaryTaken) { v.militaryTaken = true; militaryCrime('Firing a military weapon'); }
}
function arrestPlayer() {
  wanted = 0; pursuitBackupCooldown = 0; militaryAlert = 0; lastPlayerGunshot = -Infinity;
  for (const unit of vehicles) if (unit.ai) { unit.ai.warnedFor = 0; unit.ai.responseWarned = null; }
  const fine = Math.min(stats.gold, 50 + Math.floor(rand() * 150));
  stats.gold -= fine;
  const station = civicBuildings.filter(b => b.type === 'police')
    .sort((a, b) => distXZ(a, player.position) - distXZ(b, player.position))[0];
  if (station) player.position.set(station.x, 0, station.maxZ + 4); else player.position.copy(SPAWN);
  player.position.y = groundY(player.position.x, player.position.z);
  vy = 0; pvel.set(0, 0, 0);
  toast(fine > 0 ? `Arrested! Released after paying a $${fine} fine.` : 'Arrested! You had nothing on you to fine — released with a warning.');
  careers?.convict('Arrested by the police');   // it goes on your criminal record
  if (society?.carTheftsSolved()) for (const v of vehicles) if (v.theft?.state === 'solved') v.theft = null;   // the cars you stole are closed cases now
}
function policeChase(v, dt) {
  const ai = v.ai, p = v.group.position;
  const transitTarget=transitArrestTarget(transport);
  ai.chasing = true; ai.parked = false;
  ai.ramCd -= dt;
  const actualTarget = inCar ? driving.group.position : player.position;
  const tp = transitTarget?.position||(!inCivicInterior && policeCanSee(v, actualTarget) ? actualTarget : policeLastSeen);
  const want = Math.atan2(tp.x - p.x, tp.z - p.z);
  v.group.rotation.y += clamp(angleDiff(v.group.rotation.y, want), -2.2 * dt, 2.2 * dt);
  const d = distXZ(p, tp);
  const captureSpeed=transitTarget?Math.min(22,Math.sqrt(4*Math.max(0,d-3))):inCar?Math.min(24,Math.max(0,Math.abs(driving.speed)+2)):Math.min(16,Math.sqrt(4*Math.max(0,d-3)));
  v.speed=lerp(v.speed,captureSpeed,1-Math.exp(-3*dt));
  ai.warningTimer=(ai.warningTimer||0)-dt;if(ai.warningTimer<=0&&d<35){toast('Police: stop and surrender. Use Interact near an officer.');ai.warningTimer=10;}
  policeShoot(v, ai, d, actualTarget, dt);
  // Something in the way (a building between it and you): it drives round by the roads instead of into the wall
  if (!transitTarget && d > 25 && !ai.officer?.out) {
    ai.chaseCheck = (ai.chaseCheck || 0) - dt;
    if (ai.chaseCheck <= 0) { ai.chaseCheck = 0.5; ai.chaseBlocked = !openLine(p, tp, 1.4); }
    if (ai.chaseBlocked) {
      ai.chaseAge = (ai.chaseAge || 0) + dt;
      const end = ai.chaseRoute?.pts[ai.chaseRoute.pts.length - 1];
      if (!ai.chaseRoute || ai.chaseAge > 2 && end && distXZ(end, tp) > 15) { const pts = roadRouter(p, tp) || []; ai.chaseRoute = { pts: [...pts, new THREE.Vector3(tp.x, 0, tp.z)], i: 0 }; ai.chaseAge = 0; }
      followRoute(v, ai.chaseRoute, dt, 20, false);
      return;
    }
    ai.chaseRoute = null;
  }
  // Close enough: pull over, and an officer gets out and comes to cuff you on foot (or drag you out of your stopped car).
  if(!transitTarget&&(ai.officer?.out||(d<16&&(!inCar||Math.abs(driving.speed)<1.5)))){policeOnFoot(v,ai,dt);return;}
  const h = v.group.rotation.y;
  p.x += Math.sin(h) * v.speed * dt;
  p.z += Math.cos(h) * v.speed * dt;
  // Road collisions are resolved centrally after movement.
  p.y = groundY(p.x, p.z);
  for (const w of v.wheels) w.rotation.x += v.speed * dt / 0.4;
  if(transitTarget){if(d<6&&transitTarget.doors){v.speed=0;const officer=v.transitOfficer??=makeHumanoid({outfit:0x243c58,hair:0x382d24,pants:0x1c2f43});if(!ai.officerDeployed){officer.root.position.copy(p).add(new THREE.Vector3(1,0,0));officer.root.visible=true;ai.officerDeployed=true;}const door=new THREE.Vector3(transitTarget.position.x,0,transitTarget.service.z+(transitTarget.service.name==='Train'?5:-3)),delta=door.sub(officer.root.position).setY(0),distance=delta.length();if(distance>.6){officer.root.position.addScaledVector(delta.normalize(),Math.min(distance,2.4*dt));officer.root.rotation.y=Math.atan2(delta.x,delta.z);collide(officer.root.position,.3);officer.root.position.y=groundY(officer.root.position.x,officer.root.position.z);animateHumanoid(officer,null,true,false,true,dt);}else{transport.leave();arrestPlayer();addTask({dur:3,end(){officer.root.visible=false;ai.officerDeployed=false;}});}}else if(v.transitOfficer){v.transitOfficer.root.visible=false;ai.officerDeployed=false;}return;}
  if (d < 3 && ai.ramCd <= 0) {
    ai.ramCd = 1.5;
    if (inCar) { /* Central collision response handles vehicle impacts. */ }
  }
}

// An officer out of the car: runs to you, cuffs you if you stay put, gives up and goes back to the car if you get away.
function policeOnFoot(v, ai, dt) {
  const car = v.group.position;
  v.speed = lerp(v.speed, 0, 1 - Math.exp(-6 * dt));
  car.x += Math.sin(v.group.rotation.y) * v.speed * dt; car.z += Math.cos(v.group.rotation.y) * v.speed * dt; car.y = groundY(car.x, car.z);
  const o = ai.officer ??= { h: makeHumanoid({ outfit: 0x243c58, hair: 0x2b1d14, pants: 0x1c2f43, skin: [0x8d5a3b, 0xd9a07a, 0xffdcc0, 0x6b4430][Math.floor(Math.random() * 4)] }), out: false, cuff: 0, back: false };
  if (!o.h.cap) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0x1c2f43 })); cap.position.y = 1.9; o.h.rig.add(cap); o.h.cap = cap; }
  // nobody is untouchable: the officer is a body you can hit (and knock out)
  o.e ??= makeEnemy({ kind: 'npc', cop: true, h: o.h, root: o.h.root, radius: 0.35, height: 1.9, maxHp: 160, flashMats: o.h.flashMats, hidden: !o.out, ped: { state: 'cop', bounds: null } });
  if (!o.e.alive) { o.cuff = 0; if (!o.downNoted) { o.downNoted = true; o.out = true; } return; }   // knocked out: lies there; the car waits
  o.e.hidden = !o.out;
  if (!o.out) { if (Math.abs(v.speed) > 1) return; const side = new THREE.Vector3(Math.cos(v.group.rotation.y), 0, -Math.sin(v.group.rotation.y)).multiplyScalar(1.4); o.h.root.position.copy(car).add(side); o.h.root.visible = true; o.out = true; o.back = false; o.cuff = 0; toast('👮 An officer jumps out: "Stay where you are! Hands where I can see them!"'); } o.e.hidden = !o.out;
  const target = inCar ? driving.group.position : player.position, op = o.h.root.position;
  const toYou = Math.hypot(target.x - op.x, target.z - op.z), toCar = Math.hypot(car.x - op.x, car.z - op.z);
  if (!o.back && (toYou > 38 || (inCar && Math.abs(driving.speed) > 4))) { o.back = true; toast('👮 The officer gives up the foot chase and runs back to the car.'); }
  const goal = o.back ? car : target, gd = o.back ? toCar : toYou;
  if (o.back && toCar < 1.8) { o.out = false; o.h.root.visible = false; o.e.hidden = true; return; }   // back in the car, the chase goes on
  if (o.e.stun > 0) return;
  // you hit them: they stop trying to cuff you and fight (baton), until you go down or they lose you
  o.e.copAngry = Math.max(0, (o.e.copAngry || 0) - dt);
  if (o.e.copAngry > 0 && !o.back && !inCar && toYou <= 1.4) {
    o.h.root.rotation.y = Math.atan2(target.x - op.x, target.z - op.z); animateHumanoid(o.h, null, false, false, true, dt);
    o.hitCd = (o.hitCd || 0) - dt;
    if (o.hitCd <= 0) { o.hitCd = 0.85; o.h.armR.pivot.rotation.x = -1.7; hurtPlayer(7 + Math.random() * 5, op, 5, 'Beaten by a police officer'); }
    else o.h.armR.pivot.rotation.x = lerp(o.h.armR.pivot.rotation.x, -0.5, 1 - Math.exp(-8 * dt));
    if (stats.hp < 25) { o.e.copAngry = 0; toast('👮 You\'re down. The cuffs go on.'); o.out = false; o.h.root.visible = false; o.e.hidden = true; o.cuff = 0; arrestPlayer(); }
    return;
  }
  if (gd > 1.1) { const sp = Math.min(gd, 6.2 * dt); const dx = (goal.x - op.x) / gd, dz = (goal.z - op.z) / gd; op.x += dx * sp; op.z += dz * sp; collide(op, 0.35); op.y = groundY(op.x, op.z); o.h.root.rotation.y = Math.atan2(dx, dz); animateHumanoid(o.h, null, true, true, true, dt); o.cuff = Math.max(0, o.cuff - dt); }
  else if (!o.back) {   // right next to you: cuffs on if you don't break away
    o.h.root.rotation.y = Math.atan2(target.x - op.x, target.z - op.z); animateHumanoid(o.h, null, false, false, true, dt); o.h.armR.pivot.rotation.x = o.h.armL.pivot.rotation.x = -1.3;
    if (o.cuff === 0) toast(inCar ? '👮 The officer yanks your door open: "Out of the car!"' : '👮 "You\'re under arrest." Run now or the cuffs go on!');
    o.cuff += dt;
    if (o.cuff > 1.6) { if (inCar) exitVehicle(true); o.out = false; o.h.root.visible = false; o.e.hidden = true; o.cuff = 0; arrestPlayer(); }
  }
}
// Arrest first. Resisting after a warning permits nonlethal lasers; only a
// drawn gun or recent player gunfire permits firearm response.
function policeShoot(v, ai, d, target, dt) {
  ai.shootCd = (ai.shootCd ?? 1.5) - dt;
  const visible = d <= 32 && !inCivicInterior && policeCanSee(v, target);
  if (!visible) { ai.warnedFor = 0; return; }
  ai.warnedFor = (ai.warnedFor || 0) + dt;
  const armed = ['pistol','rifle'].includes(adventureServices?.equipped);
  const resisting = inCar ? Math.abs(driving?.speed || 0) > 2 : pvel.length() > 1.5 || (ai.officer?.e?.copAngry || 0) > 0;
  const response = enforcementResponse({ armed, fired: performance.now() - lastPlayerGunshot < 12000, resisting, warnedFor: ai.warnedFor });
  if (response === 'arrest') { ai.responseWarned = null; return; }
  if (ai.shootCd > 0) return;
  ai.shootCd = 1.1 + Math.random() * 0.6;
  if (ai.responseWarned !== response) { ai.responseWarned = response; toast(response === 'laser' ? 'Stop resisting. Nonlethal stun laser deployed.' : 'Armed suspect! Drop your gun and surrender.'); }
  const from = v.group.localToWorld(new THREE.Vector3(0.9, 1.3, 0.6)), to = target.clone(); to.y += inCar ? 0.8 : 1.2;
  const miss = Math.min(0.75, 0.25 + d / 60);
  to.x += (Math.random() - 0.5) * miss * 4; to.z += (Math.random() - 0.5) * miss * 4;
  const len = from.distanceTo(to), tracer = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, len), new THREE.MeshBasicMaterial({ color: response === 'laser' ? 0x65dfff : 0xffe08a }));
  tracer.position.copy(from).lerp(to, 0.5); tracer.lookAt(to); scene.add(tracer);
  setTimeout(() => { tracer.removeFromParent(); tracer.geometry.dispose(); tracer.material.dispose(); }, 70);
  burst(from, 4, [0xfff1a0, 0xffa53a], 3, 0.06, 0.12);
  worldAudio?.impact?.(6);
  if (Math.random() > miss) {
    if (response === 'laser') { stats.energy = Math.max(0, stats.energy - 18); pvel.multiplyScalar(.2); if(inCar&&driving)driving.speed*=.45; }
    else if (inCar && driving) damageVehicle(driving, 5, to);
    else hurtPlayer(8, from, 2, 'Shot by the police');
  }
}
function busArrive(v, stop) {
  if (!stop) return;
  if (busRide?.v === v) toast('Bus stop. Press E (or the action button) to get off.');
  const door = busDoor(v);
  const off = Math.min(v.passengers.length, 1 + Math.floor(Math.random() * 2));
  for (let i = 0; i < off; i++) {   // people get off
    const e = v.passengers.shift();
    e.hidden = false;
    e.root.visible = true;
    e.root.position.copy(door);
    const n = nearestCorner(door);
    Object.assign(e.ped, { state: 'wander', node: n, prev: null, target: cornerPos(n), stop: null, bus: null });
  }
  stop.waiting = stop.waiting.filter(e => e.alive && !e.hidden && (e.ped.state === 'waiting' || e.ped.state === 'toStop'));
  for (const e of stop.waiting) { e.ped.state = 'boarding'; e.ped.bus = v; }   // people get on
  stop.waiting = [];
}

function updateVehicles(dt) {
  for (const v of vehicles) {
    if(isRoadVehicle(v)&&(v.health??100)<100)applyVehicleCondition(v);
    if(isRoadVehicle(v)&&!v.disabled&&v.health<35){v.conditionSmoke=(v.conditionSmoke||0)-dt;if(v.conditionSmoke<=0){v.conditionSmoke=.6;spawnParticle(at(v.group.position,1.3),new THREE.Vector3(0,1.5,0),0x5d6365,.25,.8,0);}}
    if(v.displayCar){v.speed=0;continue;}
    if(v.taskDriven)continue;
    if(v.bridgeFlight){driveVehicle(v,dt);continue;}
    if(v.routeTraffic&&v!==driving)continue;
    if (v.disabled || (v.ai?.parked && !(v.kind==='police'&&wanted>0&&(v.ai.dispatch||v.ai.alerted)) && !(v.kind === 'tank' && militaryAlert > 0))) { v.speed = 0; continue; }
    v.crashCooldown = Math.max(0, (v.crashCooldown || 0) - dt);
    const roadStart = v.group.position.clone();
    if (v.ai?.officer?.out && !(v.kind === 'police' && wanted > 0)) { const o = v.ai.officer; o.out = false; o.h.root.visible = false; if (o.e) { o.e.hidden = true; if (!o.e.alive) { o.e.alive = true; o.e.hp = o.e.maxHp; o.e.respawn = 0; o.h.rig.rotation.set(0, 0, 0); o.h.rig.position.y = 0; } o.e.copAngry = 0; } o.downNoted = false; }   // chase over: the officer is back in the car
    if (v === driving || !v.ai) driveVehicle(v, dt);
    else if (v.kind === 'police' && wanted > 0 && !dungeon && policeEngaged(v)) policeChase(v, dt);
    else if (v.kind === 'police' && v.ai.dispatch) { v.ai.parked = false; v.ai.homeRoute = null; policeRespond(v, dt); }   // on the way from the station, along the roads
    else if (!v.ai.from && !v.ai.chasing && !v.ai.rejoin && v.kind !== 'tank' && !(v.kind === 'police' && v.stationHome)) { v.speed = 0; continue; }   // no lane route: just wait (never crash the traffic code)
    else if (v.kind === 'tank' && militaryAlert > 0 && !dungeon) tankChase(v, dt);
    else if(v.kind==='police'&&v.stationHome){const h=v.stationHome;if(distXZ(v.group.position,h)<3&&!v.ai.homeRoute){v.ai.parked=true;v.ai.chasing=false;v.speed=0;}else{if(!v.ai.homeRoute){const pts=roadRouter(v.group.position,h);v.ai.homeRoute={pts:[...(pts||[]),h.clone()],i:0};}if(followRoute(v,v.ai.homeRoute,dt,11,true)){const p=v.group.position,d=distXZ(p,h),k=d>.05?Math.min(1,2*dt/d):1;p.x+=(h.x-p.x)*k;p.z+=(h.z-p.z)*k;v.group.rotation.y=k<1?lerpAngle(v.group.rotation.y,v.stationYaw||0,1-Math.exp(-3*dt)):v.stationYaw||0;/* (it stops a few metres short: the last bit is eased into the bay, straight) */if(k===1){v.ai.homeRoute=null;v.ai.parked=true;v.ai.chasing=false;v.speed=0;}}}}   // back to the station along the roads, then into its space
    else {
      if (v.ai.chasing) { v.ai.chasing = false; v.ai.rejoin = true; }   // chase over: drive back to the beat along the roads
      if (!v.ai.rejoin || policeRejoin(v, dt)) trafficDrive(v, dt);
    }
    resolveRoadMovement(v, roadStart, dt);
    resolveRailCollision(v,roadStart);
  }
}

// Defence Force response to intruders at restricted sites. Tanks leave their bays,
// close to firing range and shell the intruder until the alert expires; afterwards
// they are quietly recovered to their bays once nobody is watching.
let tankFireTimer=0;
function tankChase(v,dt){
  const target=inCar&&driving?driving.group.position:player.position,p=v.group.position;
  const delta=target.clone().sub(p).setY(0),d=delta.length();
  v.group.rotation.y=lerpAngle(v.group.rotation.y,Math.atan2(delta.x,delta.z),1-Math.exp(-2.5*dt));
  const desired=d>9?9:0;v.speed=lerp(v.speed||0,desired,1-Math.exp(-2*dt));
  const step=fwdOf(v.group).multiplyScalar(v.speed*dt);p.add(step);collide(p,v.radius||2.6);p.y=groundY(p.x,p.z,p.y);
  for(const w of v.wheels||[])w.rotation.x+=v.speed*dt/0.4;
  const ai=v.ai??={};ai.warningTimer=(ai.warningTimer||0)-dt;
  if(d<35&&ai.warningTimer<=0){toast('Defence Force: stop for arrest. Do not draw a weapon.');ai.warningTimer=10;}
  policeShoot(v,ai,d,target,dt);
  if(ai.officer?.out||(d<16&&(!inCar||Math.abs(driving.speed)<1.5)))policeOnFoot(v,ai,dt);
}
function updateMilitary(dt){
  updateMilitaryPolice(dt);if(militaryAlert>0){militaryAlert-=dt;if(militaryAlert<=0){toast('Defence Force alert stood down.');standDownMPs();}}
  else for(const v of vehicles){if(!v.militaryHome||v.disabled)continue;
    const away=distXZ(v.group.position,v.militaryHome)>3,watched=distXZ(player.position,v.group.position)<150||distXZ(player.position,v.militaryHome)<150;
    if(away&&!watched){v.group.position.copy(v.militaryHome);v.group.rotation.y=v.militaryYaw;v.speed=0;}}
}
// Driver & Vehicle Licensing counter
function openLawPanel(){
  let panel=document.getElementById('lawPanel');
  if(!panel){panel=document.createElement('section');panel.id='lawPanel';panel.hidden=true;panel.innerHTML='<div><h2>Driver &amp; Vehicle Licensing</h2><p id="lawSummary" role="status"></p><p>Town roads are 30 mph. Speeding and red lights: 100 gold and 3 points. Pavement driving: 100 gold. 12 points disqualifies you. Driving without a licence adds 300 gold and 6 points when you are caught.</p><div id="lawActions"></div><div id="lawHistory"></div><button id="lawClose" type="button">Close</button></div>';document.body.append(panel);
    panel.querySelector('#lawClose').onclick=()=>{panel.hidden=true;if(!boardOpen&&!settingsOpen)requestGameControl();};}
  const render=()=>{panel.querySelector('#lawSummary').textContent=roadLaw.summary();const actions=panel.querySelector('#lawActions');actions.replaceChildren();
    for(const [label,fn] of [['Theory test (23 gold)',roadLaw.takeTheory],['Practical driving test (62 gold)',roadLaw.takePractical],['Pay outstanding fines',roadLaw.payDebt],['Complete disqualification and retest course (500 gold)',roadLaw.serveBan]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{fn();render();saveSolo();};actions.append(b);}
    const hist=panel.querySelector('#lawHistory');hist.replaceChildren();for(const h of roadLaw.licence.history){const p=document.createElement('p');p.className='supportSkillRow';p.textContent=`${h.key}: ${h.fine} gold${h.points?', '+h.points+' points':''}`;hist.append(p);}};
  pauseForPanel();panel.hidden=false;render();
}

// Temporary testing toggles — requested as a "for now" state, meant to be
// flipped back off later, not a permanent design change.
// Former test toggles, now off: needs drain and walking speed is human (powers add to it).
const CHEAT_NO_NEEDS = false;
const CHEAT_SPEED_MULT = 1;
// The body's other needs: the toilet and keeping clean. Warnings come as toasts; leave it too long and you have
// an accident (not in god mode).
let lastHunger = null;
function updateBody(dt) {
  const ate = lastHunger == null ? 0 : Math.max(0, stats.hunger - lastHunger); lastHunger = stats.hunger;
  stats.bladder = clamp((stats.bladder ?? 50) + 100 / (DAY_LEN / 4) * dt + ate * 0.12, 0, 100);
  stats.bowel = clamp((stats.bowel ?? 40) + 100 / (DAY_LEN * 1.1) * dt + ate * 0.3, 0, 100);
  stats.clean = clamp((stats.clean ?? 60) - 100 / (DAY_LEN * 1.5) * (action || keys.ShiftLeft ? 3 : 1) * dt, 0, 100);
  const warn = (k, at, msg) => { if (!needWarned[k] && at) { needWarned[k] = true; toast(msg); } };
  warn('bladder', stats.bladder >= 80, '🚽 You need a wee. Find a toilet.');
  warn('bowel', stats.bowel >= 85, '🚽 You really need the toilet.');
  warn('clean', stats.clean <= 20, "🧼 You haven't washed in a while. People can smell it: have a shower.");
  if (stats.clean > 40) needWarned.clean = false;
  if (isAdmin && adminGod) return;
  if (stats.bladder >= 100 || stats.bowel >= 100) {
    const which = stats.bladder >= 100 ? 'bladder' : 'bowel';
    if (which === 'bladder') stats.bladder = 0; else stats.bowel = 0;
    stats.clean = Math.min(stats.clean, 5); needWarned = {};
    toast("😳 You couldn't hold it any longer and didn't make it to a toilet. You need a shower and clean clothes.");
  }
}
function updateNeeds(dt) {
  if (!CHEAT_NO_NEEDS) {
    // Real rhythm on the game clock (3x real time): hungry again after ~6 game-hours (2 real
    // hours), empty after ~1.2 game days.
    stats.hunger = clamp(stats.hunger - 100 / (DAY_LEN * 1.2) * drainMul() * dt, 0, 100);
    // Energy: hard work (sprinting, fighting, working) burns it; taking it easy gives it back.
    // Standing still or sitting refills it in about an hour and a half; strolling, about three.
    const strolling = inputDir().lengthSq() > 0 && !keys.ShiftLeft, resting = !strolling && !action && !keys.ShiftLeft;
    if (sitting || resting || (inCar && !keys.ShiftLeft)) stats.energy = clamp(stats.energy + 100 / 5400 * dt, 0, 100);
    else if (strolling && !action) stats.energy = clamp(stats.energy + 100 / 10800 * dt, 0, 100);
    else stats.energy = clamp(stats.energy - 100 / (DAY_LEN * 0.4) * drainMul() * dt, 0, 100);
    updateBody(dt);
  }
  if (!CHEAT_NO_NEEDS && (stats.hunger === 0 || stats.energy === 0)) { stats.hp -= 0.5 * dt; noteHpLoss(stats.hunger === 0 ? 'Starving: eat something' : 'Exhausted: get some sleep'); }   // starvation/exhaustion is slow, not instant
  else if (stats.hunger > 30) stats.hp += 1 * dt;
  // A frail birth (very low peace) bleeds health passively, roughly 1/sec at the floor,
  // tapering off above peace 25 — this is the one stat with a real, constant downside.
  const peace = origin?.stats.peace ?? 55;
  if (peace < 25) { stats.hp -= (25 - peace) / 25 * dt; noteHpLoss('Frail health (low Peace from your birth)'); }
  stats.hp = Math.min(maxHp(), stats.hp);
  if (stats.hp <= 0) {
    const deathPos = (inCar && driving ? driving.group.position : player.position).clone();
    const storyDeath = soloMode && !!system?.active();
    navy?.reset();intercityRail?.reset();cityServices?.reset();
    metro?.reset();
    sewers?.reset();
    transport?.cancel();
    sitting = false; sitReturnPosition = null;
    stats.hp = maxHp(); stats.hunger = 60; stats.energy = 60;
    wanted = 0; pursuitBackupCooldown = 0;   // fainting shouldn't leave police still chasing you home
    if (inCar) exitVehicle(true);
    if (riding) { riding.ridden = false; riding = null; player.visible = true; }
    if (dungeon) leaveDungeon();
    action = null;
    player.position.copy(SPAWN);
    if (storyDeath) system.died(deathPos);
    else toast(hosting.room?'You respawned in '+hosting.room.city+'.':'You fainted and woke up at home.');
  }
}

let lampTimer = 0;
const sunColorLow = new THREE.Color(0xffa060), sunColorHigh = new THREE.Color(0xfff4e0);
const hemiDay = new THREE.Color(0xcfe6ff), hemiNight = new THREE.Color(0x8a9ad0);   // city glow at night
const moonColor = new THREE.Color(0xb8c8ff);
function updateWorldLight(dt) {
  const focus = inCar ? driving.group.position : player.position;
  const inSpace=!!spaceCentre?.inSpace;spaceStars.visible=false;spaceStars.position.copy(camera.position);for(const cloud of clouds)cloud.visible=!inSpace&&!(navy?.rider?.depth>2)&&!metro?.underground&&!sewers?.underground&&!dungeon;
  const a = dayTime * Math.PI * 2;
  const elev = Math.sin(a);
  tintClouds(elev, weatherState === 'rain' || weatherState === 'storm');
  const sunDir = new THREE.Vector3(Math.cos(a), elev, 0.35).normalize();

  const day = clamp(elev * 3, 0, 1);
  // By day the light comes from the sun; at night the same light becomes moonlight from the
  // opposite side of the sky, so streets keep soft shadows and never go fully dark.
  const moon = elev < 0;
  sun.position.copy(focus).addScaledVector(moon ? new THREE.Vector3(-sunDir.x, Math.max(0.35, -sunDir.y), -sunDir.z).normalize() : sunDir, 120);
  sun.target.position.copy(focus);
  sun.intensity = moon ? 0.55 * clamp(-elev * 4, 0, 1) * skyBodies.moonLight : 2.4 * day;   // (a full moon lights the streets; a new moon hardly)
  if (moon) sun.color.copy(moonColor); else sun.color.copy(sunColorLow).lerp(sunColorHigh, day);
  hemi.intensity = 0.62 + 0.38 * clamp(elev * 2 + 0.2, 0, 1);
  renderer.toneMappingExposure = 1.1 + 0.25 * clamp(-elev * 3, 0, 1);
  hemi.color.copy(hemiNight).lerp(hemiDay, clamp(elev * 3 + 0.3, 0, 1));

  // Sky colours: dusk at the horizon, blending to day above and night below
  const top = skyUniforms.top.value, horizon = skyUniforms.horizon.value;
  if (elev > 0) {
    const t = clamp(elev * 4, 0, 1);
    top.copy(SKY.duskTop).lerp(SKY.dayTop, t);
    horizon.copy(SKY.duskHorizon).lerp(SKY.dayHorizon, t);
  } else {
    const t = clamp(-elev * 5, 0, 1);
    top.copy(SKY.duskTop).lerp(SKY.nightTop, t);
    horizon.copy(SKY.duskHorizon).lerp(SKY.nightHorizon, t);
  }
  const haze = rain?.haze ?? (weatherState === 'rain' ? 1 : 0);   // rain: a blue-grey haze closes in
  if (haze > 0) { top.lerp(RAIN_TOP, 0.65 * haze); horizon.lerp(RAIN_HAZE, 0.7 * haze); sun.intensity *= 1 - 0.55 * haze; hemi.color.lerp(RAIN_LIGHT, 0.6 * haze); }   // overcast: dim, blue-grey light
  scene.fog.color.copy(horizon);
  sky.position.copy(camera.position);
  sunDisc.position.copy(camera.position).addScaledVector(sunDir, perfBudget.celestialDistance());
  moonDisc.position.copy(camera.position).addScaledVector(sunDir, -perfBudget.celestialDistance());
  sunDisc.visible = elev > -0.1 && weatherState !== 'rain';
  moonDisc.visible = false;   // (the moon is sky-bodies.js's now: craters, its real phase, its own place in the sky)
  skyBodies.update({ camera, dayTime, sunDir, weather: weatherState, inSpace, distance: perfBudget.celestialDistance(), oldSun: sunDisc, oldMoon: moonDisc, dt });

  // Drift with the wind and wrap around the camera so clouds cover the whole world.
  const half = CLOUD_SPAN / 2;
  for (const c of clouds) {
    c.position.x += dt * 2;
    const dx = c.position.x - camera.position.x, dz = c.position.z - camera.position.z;
    if (dx > half) c.position.x -= CLOUD_SPAN; else if (dx < -half) c.position.x += CLOUD_SPAN;
    if (dz > half) c.position.z -= CLOUD_SPAN; else if (dz < -half) c.position.z += CLOUD_SPAN;
  }

  // Night lighting: windows, street lamps, headlights
  const glow = clamp(0.6 - elev * 3, 0, 1);
  for (const m of glowMats) m.emissiveIntensity = glow * 1.3;
  lanternMat.emissiveIntensity = glow * 3;
  lastNightGlow = glow;
  if (!(inCar && driving && isRoadVehicle(driving))) headlight.intensity = glow * 80;
  headMat.emissiveIntensity = 0.3 + glow * 2;
  const flash = wanted > 0 ? Math.floor(performance.now() / 180) % 2 : -1;   // police sirens
  sirenRed.emissiveIntensity = flash === 0 ? 4 : 0;
  sirenBlue.emissiveIntensity = flash === 1 ? 4 : 0;
  const ambFlash = Math.floor(performance.now() / 150) % 2;   // ambulance light bar, always on while responding
  ambRed.emissiveIntensity = ambFlash === 0 ? 4 : 0;
  ambWhite.emissiveIntensity = ambFlash === 1 ? 4 : 0;

  lampTimer -= dt;
  if (lampTimer <= 0) {
    lampTimer = 0.5;
    (dungeon ? torchSpots : lampSpots.filter((_, i) => !lampBroken[i])).map(p => ({ p, d: distXZ(p, focus) })).sort((x, y) => x.d - y.d).slice(0, lampLights.length)
      .forEach((n, i) => lampLights[i].position.set(n.p.x, dungeon ? n.p.y : n.p.y + 4, n.p.z));
  }
  for (const l of lampLights) l.intensity = dungeon ? 40 : glow * 48;

  if(inSpace){top.set(0x000106);horizon.set(0x02030a);scene.fog.color.set(0x000106);scene.fog.near=600;scene.fog.far=950;sunDisc.visible=moonDisc.visible=false;sun.intensity=1.1;sun.color.set(0xffffff);hemi.intensity=.35;hemi.color.set(0xc7d2e5);return;}
  if(navy?.rider?.depth>2){top.set(0x15465c);horizon.set(0x15465c);scene.fog.color.set(0x15465c);scene.fog.near=6;scene.fog.far=75;hemi.intensity=.65;hemi.color.set(0x8fc9dc);sunDisc.visible=moonDisc.visible=false;return;}
  if(metro?.underground){top.set(0x102535);horizon.set(0x102535);scene.fog.color.set(0x102535);scene.fog.near=12;scene.fog.far=90;sun.intensity=.02;hemi.intensity=.35;hemi.color.set(0xa9c9d9);sunDisc.visible=moonDisc.visible=false;return;}
  if(sewers?.underground){top.set(0x111a15);horizon.set(0x111a15);scene.fog.color.set(0x111a15);scene.fog.near=8;scene.fog.far=55;sun.intensity=.03;hemi.intensity=.25;hemi.color.set(0xb5c5aa);sunDisc.visible=moonDisc.visible=false;return;}
  // Inside a dungeon: themed sky, thick fog and torchlight instead of the sun
  if (dungeon) {
    const th = THEMES[dungeon.gate.theme];
    top.set(th.skyTop); horizon.set(th.fog);
    scene.fog.color.copy(horizon);
    scene.fog.near = 15; scene.fog.far = 95;
    sun.intensity = 0.6; sun.color.set(th.light);
    hemi.intensity = 0.45; hemi.color.set(th.light);
    sunDisc.visible = moonDisc.visible = false;
  } else {
    scene.fog.near = 140 - 125 * haze; scene.fog.far = 600 - 450 * haze;   // rain closes the distance in
    const mist = wilds?.mistAt(player.position) || 0;   // deep in Mistwood the fog closes right in
    if (mist > 0) { scene.fog.near *= 1 - mist * 0.97; scene.fog.far = THREE.MathUtils.lerp(scene.fog.far, 38, mist); scene.fog.color.lerp(MIST_COLOR, mist * 0.8); horizon.lerp(MIST_COLOR, mist * 0.8); }
  }
}

const MIST_COLOR = new THREE.Color(0xc3cbcf);
const raycaster = new THREE.Raycaster();
// First-person driving: you sit in a proper cabin (car-cockpit.js)
const cockpit = createCockpit({ scene, makeTex });
const hasCockpit = v => v && ['car', 'police', 'ambulance'].includes(v.kind) && !v.isTow;
function updateCockpit(dt) {
  const on = inCar && cameraView === 'first' && !cine && hasCockpit(driving);
  if (!on) return cockpit.update(null);
  const st = carControls.state || {};
  cockpit.update(driving, { speed: driving.speed, maxSpeed: driving.maxSpeed, steer: (keys.KeyA ? 1 : 0) - (keys.KeyD ? 1 : 0), gear: st.stalled ? '!' : transmissionAuto ? st.sel : st.gear, handbrake: !!keys.Space || st.sel === 'P', lights: st.lights && st.lights !== 'off' && lastNightGlow > 0.3, revs: st.rev }, dt);
}
// A cut-scene camera (the Story Mode opening): while set, the camera glides between marks and the player can't move it.
let cutCam = null;
// ---- routines: something you do with your body for a while (a workout, a bowl) ----
// Each step: where you stand (x, y, z), which way you face (yaw), for how long, and what your body does (a pose,
// or one that changes with time, jogging, lying down); E or a movement key stops it.
let routine = null;
function startRoutine(steps, done) {
  if (inCar || riding || swimming) return false; if (sitting) toggleSit(null);
  routine = { steps, i: 0, t: 0, done, back: player.position.clone() }; action = null; vy = 0; pvel.set(0, 0, 0); return true;
}
function stopRoutine(finished) {
  const r = routine; if (!r) return; routine = null; if (r.camOn) camOverride = null; r.steps[r.i]?.leave?.(); player.rotation.x = 0;
  const s = r.steps[r.i] || r.steps.at(-1); if (s?.exit) player.position.set(s.exit[0], s.exit[1], s.exit[2]);
  if (finished) r.done?.(); else if (!r.quiet) toast('You stop.');
}
function runRoutine(dt) {
  const r = routine, s = r.steps[r.i]; if (!s) return stopRoutine(true);
  if (!s.started) { s.started = true; s.enter?.(); }
  r.t += dt; player.position.set(s.x, s.y, s.z); player.rotation.y = s.yaw; player.rotation.x = s.lie ? -Math.PI / 2 : 0; vy = 0;
  if (s.cam) { if (!camOverride || camOverride.step !== s) camOverride = { step: s, snap: !r.camOn, pos: new THREE.Vector3(...s.cam), at: new THREE.Vector3(s.x, s.y + (s.lie ? 0.5 : 1.0), s.z) }; r.camOn = true; }   // a camera that shows you doing it
  s.update?.(dt, r.t);
  animateHumanoid(P, typeof s.pose === 'function' ? s.pose(r.t) : s.pose || null, !!s.moving, false, true, dt);
  if (r.t >= s.dur) { s.leave?.(); player.rotation.x = 0; r.i++; r.t = 0; if (r.i >= r.steps.length) { const exit = s.exit; routine = null; if (r.camOn) camOverride = null; if (exit) player.position.set(exit[0], exit[1], exit[2]); r.done?.(); } }
}
const MOVE_KEYS_R = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);
addEventListener('keydown', e => { if (routine && !routine.locked && (e.code === 'KeyE' || MOVE_KEYS_R.has(e.code))) { e.stopImmediatePropagation(); stopRoutine(false); } }, true);
// A fixed camera for a while (bowling: looking down the lane over your shoulder).
let camOverride = null;
function updateCamera(dt) {
  if (camOverride) { player.visible = !inCar; if (camOverride.snap) { camera.position.copy(camOverride.pos); camOverride.snap = false; } else camera.position.lerp(camOverride.pos, 1 - Math.exp(-6 * dt)); camera.lookAt(camOverride.at); return; }   // (you see yourself, even indoors)
  if (cutCam) {
    // the game is paused during a cut-scene (dt is 0 then), so the camera keeps its own clock
    const now = performance.now(), real = Math.min(0.25, (now - (cutCam.t || now)) / 1000); cutCam.t = now;
    if (openingActs?.acting()) { player.visible = false; openingActs.update(real); return; }   // an acted page: opening-acts.js has the camera (your body waits, hidden)
    const st = cutCam.steps[0];
    if (st) {   // walk to the next step at walking pace, with a slight head bob, turning toward where it looks
      const to = new THREE.Vector3(st.to.x, st.to.y, st.to.z), d = to.clone().sub(cutCam.pos), len = d.length();
      const move = Math.min(len, 1.3 * real);
      if (len > 0.001) cutCam.pos.addScaledVector(d, move / len);
      cutCam.walked += move;
      cutCam.look.lerp(new THREE.Vector3(st.look.x, st.look.y, st.look.z), 1 - Math.exp(-3 * real));
      if (st.open && !st.opened && len < 0.05) { st.opened = true; homeRooms.openDoor(st.open); cutCam.hold = 0.7; }
      if (cutCam.hold > 0) cutCam.hold -= real;
      else if (len < 0.01 && cutCam.look.distanceTo(new THREE.Vector3(st.look.x, st.look.y, st.look.z)) < 0.05) cutCam.steps.shift();
    }
    const bob = Math.sin(cutCam.walked * 7) * 0.025 * (cutCam.steps.length ? 1 : 0);
    camera.position.set(cutCam.pos.x, cutCam.pos.y + bob, cutCam.pos.z); camera.lookAt(cutCam.look);
    return;
  }
  { // indoors (a house, a building interior, or under any roof) -> first person
    const p = player.position;
    const indoors = !inCar && (!!interiors?.active || inCivicInterior || !!spaceCentre?.indoors ||   /* inside the space centre, or in the rocket's crew cabin */ !!houseAt(p, -0.1) || !!walkIns.inside || !!slum?.insideShack?.(p) || !!neighbours?.inside || planeBlocks.some(b => p.x > b.minX + 0.3 && p.x < b.maxX - 0.3 && p.z > b.minZ + 0.3 && p.z < b.maxZ - 0.3 && b.top > p.y + 2.2 && b.top < p.y + 40));
    // The player doesn't pick the view: first-person indoors, third-person in a vehicle,
    // and on foot it depends on the place (first-person in dungeons and underground, third-person outside).
    playerIndoors = indoors;
    const below = !!dungeon || !!sewers?.underground || !!metro?.underground;
    const want = indoors ? 'first' : inCar ? 'third' : below ? 'first' : 'third';
    if (want !== cameraView) { cameraView = want; pitch = want === 'third' ? clamp(pitch, -.1, 1.2) : pitch; }
  }
  updateCockpit(dt || 0.016);
  if(firstPersonVehicle && (cameraView !== 'first' || firstPersonVehicle !== driving || cine)){firstPersonVehicle.group.visible=!firstPersonVehicle.crashed;firstPersonVehicle=null;}
  if(inCar&&cameraView==='first'&&!cine){firstPersonVehicle=driving;driving.group.visible=false;}
  player.visible = !inCar && (cameraView !== 'first' || !!cine);
  if (cine) {   // ultimate close-up: swing around the front of the player
    cine.t += dt;
    const f = fwdOf(player), side = new THREE.Vector3(f.z, 0, -f.x), k = cine.t / cine.dur;
    const head = at(player.position, 1.6);
    camera.position.copy(head).addScaledVector(f, 3.4 - k * 1.2).addScaledVector(side, 1.6 - k * 3.2).add(new THREE.Vector3(0, 0.2, 0));
    camera.lookAt(head);
    if (cine.t >= cine.dur) { cine = null; letterbox(false); }
  } else if (cameraView === 'first') {
    const focus=inCar?driving.group.position:player.position;
    const forward=new THREE.Vector3(-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
    if(inCar&&hasCockpit(driving)){const h=driving.group.rotation.y,c=Math.cos(h),sn=Math.sin(h);camera.position.set(focus.x+COCKPIT_EYE.x*c+COCKPIT_EYE.z*sn,focus.y+COCKPIT_EYE.y,focus.z-COCKPIT_EYE.x*sn+COCKPIT_EYE.z*c);}   // the driver's seat (wheel on the right)
    else if(inCar){const h=driving.group.rotation.y;camera.position.set(focus.x+Math.sin(h)*1.2,focus.y+2,focus.z+Math.cos(h)*1.2);}
    else camera.position.copy(focus).y+=1.65;
    camera.lookAt(camera.position.clone().add(forward));
    camera.near=.03;camera.updateProjectionMatrix();
  } else {
    camera.near=.1;camera.updateProjectionMatrix();
    const focus = inCar ? driving.group.position : player.position;
    if (inCar && Math.abs(driving.speed) > 1) yaw = lerpAngle(yaw, driving.group.rotation.y + Math.PI, 1 - Math.exp(-3 * dt));
    // On foot the camera swings round behind you, to face the way you face, whenever you're moving and haven't
    // turned the camera yourself in the last second (look around with the mouse and it stays where you put it).
    // (not when you run back towards the camera: like GTA, it doesn't spin round to chase you)
    else if (!inCar && playerMoving && performance.now() - lastLookAt > 1000) {
      const behind = player.rotation.y + Math.PI, off = Math.abs(Math.atan2(Math.sin(behind - yaw), Math.cos(behind - yaw)));
      if (off < 1.9) yaw = lerpAngle(yaw, behind, 1 - Math.exp(-2.2 * dt));
    }
    const target = new THREE.Vector3(focus.x, focus.y + (inCar ? 1.8 : 1.55), focus.z);
    const offset = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    let dist = inCar ? camDist + ({ bus: 7, boat: 5, plane: 12, mech: 9, tank: 4 }[driving.kind] ?? 3) : camDist;

    // Stop the camera at walls so it never ends up inside a building
    raycaster.set(target, offset);
    raycaster.far = dist;
    const hit = raycaster.intersectObjects(camBlockers, false)[0];
    if (hit) dist = Math.max(1, hit.distance - 0.3);

    camera.position.copy(target).addScaledVector(offset, dist);
    camera.position.y = Math.max(camera.position.y,navy?.rider?.depth>2?-navy.rider.depth+.4:metro?.entrances.groundAt(player.position.x,player.position.z)!=null||deepCity?.inside(player.position.x,player.position.z,player.position.y)?player.position.y+.2:.4);   // (down a subway or in Deephaven the camera stays down with you, not up at street or sea level)
    camera.lookAt(target);
  }

  if((sewers?.underground||metro?.underground||metro?.entrances.groundAt(player.position.x,player.position.z)!=null)&&cameraView==='third'&&!cine){const eye=player.position.clone().add(new THREE.Vector3(0,1.5,0));const delta=camera.position.clone().sub(eye);if(delta.length()>2.4)camera.position.copy(eye).addScaledVector(delta.normalize(),2.4);camera.position.y=Math.min(player.position.y+3.3,camera.position.y);camera.lookAt(eye);}
  // Screen shake
  if (shake > 0.001) {
    camera.position.add(randUnit().multiplyScalar(shake * 0.5));
    shake *= Math.exp(-9 * dt);
  }

  // Roofs stay on while you're inside: the view indoors is always first-person, so you see a ceiling, not the sky.
  // (Only a destroyed house loses its roof.)
  for (const hs of houses) hs.roof.visible = hs.structure?.alive !== false;
}

function updateHud(dt) {
  const c = characters[charIdx];
  $('charName').textContent = (playerUsername ? playerUsername + '  ·  ' : '') + (inCar ? 'Driving' : c.name) + `  ·  Lv ${prog.level} ${powerTier(prog.level).rank}` + (prog.points ? ' (C)' : '') + `  | Reputation ${reputation.score} (${reputation.standing().title})`;
  $('charName').style.color = reputation.score<0 ? '#ff4d4d' : reputation.score>0?'#67b3ff':'#fff';
  $('hpBar').style.width = clamp(stats.hp / maxHp() * 100, 0, 100) + '%';
  $('hpText').textContent = `${Math.max(0, Math.round(stats.hp))} / ${maxHp()}`;
  const hpReasonEl = $('hpReason');
  if (hpReasonEl) {
    const recent = performance.now() - hpLossAt < 5000;
    hpReasonEl.textContent = recent ? `Losing health: ${hpLossReason}` : '';
    hpReasonEl.style.display = recent ? '' : 'none';
  }
  $('hungerBar').style.width = stats.hunger + '%';
  $('energyBar').style.width = stats.energy + '%';
  const hours = (dayTime * 24 + 6) % 24;
  const hh = String(Math.floor(hours)).padStart(2, '0'), mm = String(Math.floor(hours % 1 * 60)).padStart(2, '0');
  // The time and the weather are on your phone now, and your money is in the Bank app. The screen only shows the
  // cash you're carrying, while you have some on you.
  void hh; void mm; { const c = $('clock'), cash = Math.floor(stats.gold); c.textContent = cash > 0 ? `Cash ${cash} gold` : ''; c.style.display = cash > 0 ? '' : 'none'; }
  $('extra').textContent = (inCar ? `Speed ${Math.round(Math.abs(driving.speed) * 2.237)} mph${isRoadVehicle(driving) ? ' · Condition ' + Math.ceil(driving.health ?? 100) + '%' : ''}`
      + (driving.kind === 'plane' ? `  ·  Alt ${Math.round(driving.alt)} m  ·  Throttle ${Math.round(driving.plane.throttle * 100)}%` : '')
    : awaken > 0 ? `AWAKENED ${awaken.toFixed(1)}s` : '')
    + (wanted > 0 ? `  ·  WANTED ${Math.ceil(wanted)}s` : '');
  $('extra').style.display = $('extra').textContent.trim() ? '' : 'none';

  const interactTarget = resolveInteractTarget();
  let prompt = interactTarget && !actionMenu.isOpen && !actionMenu.picking && !snackShop.isOpen && !npcConversations?.open ? 'E: ' + interactTarget.label : '';
  $('prompt').textContent = mobileControls?.mobile ? prompt.replace(/^E:/, 'Interact:') : prompt;
  $('prompt').style.display = prompt ? 'block' : 'none';

  combo.t -= dt;
  if (combo.t <= 0 && combo.count) { combo.count = 0; combo.dmg = 0; $('combo').style.opacity = 0; }
  updateHotbar();
}

// =====================================================================
// MAIN LOOP
// =====================================================================
const reconstruction = createReconstruction({ scene, colliders, camBlockers, planeBlocks, groundY, makeTex, toast,
  makeOfficer: () => makeHumanoid({ outfit: 0xffa52b, hair: 0x483829, pants: 0x324252 }),
  animateOfficer: (officer, moving, dt) => animateHumanoid(officer, null, moving, false, true, dt),
  dispose(obj) { obj.removeFromParent(); const geometries=new Set(), materials=new Set(), textures=new Set();obj.traverse(child=>{if(!child.isMesh)return;geometries.add(child.geometry);for(const m of Array.isArray(child.material)?child.material:[child.material]){materials.add(m);if(m.map)textures.add(m.map);}});for(const t of textures)t.dispose();for(const m of materials)m.dispose();for(const g of geometries)g.dispose(); }
});
let nextConstructionShift = 0;
function buyFood(price, energy) {
  if (stats.gold < price) { toast('Not enough gold. Visit the construction office for a shift.'); return; }
  stats.gold -= price; stats.hunger = 100; stats.energy = Math.min(100, stats.energy + energy);
  toast('Food purchased. Hunger restored.');
}
townPlaces = buildPlaces({ makePerson: makeHumanoid, animatePerson: (h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt), playerY:()=>player.position.y, playerPos:()=>player.position, scene, box, colliders, camBlockers, planeBlocks, sitSpots, interactables, makeTex, toast,
  policeReception() { toast(wanted > 0 ? 'An active pursuit is in progress. Lose the pursuing units before returning to reception.' : 'Police reception: no active wanted alert. Public reception and custody viewing are open.'); },
  constructionShift() {
    if (performance.now() < nextConstructionShift) { toast('Next shift available in ' + Math.ceil((nextConstructionShift - performance.now()) / 1000) + ' seconds.'); return; }
    nextConstructionShift = performance.now() + 60000; stats.gold += 75; stats.energy = Math.max(0, stats.energy - 15); gainXp(15); toast('Construction shift completed: +75 gold, +15 XP, −15 energy.');
  },
  buyGroceries: () => kitchen ? kitchen.openGroceries('Ashford Supermarket') : buyFood(15, 10), buyMeal: () => buyFood(10, 20),
  restrictedEntry: () => raiseWanted(90),
  addPoliceCar(x, z) { const v = makeVehicle('police', 0xf5f6fa); v.group.position.set(x, 0, z); v.ai = { from: nearestNode(v.group.position), to: [4, 0], prev: null, s: 0, cruise: 12, parked: true, stopTimer: 0, stopped: false, chasing: false, blockedT: 0, ignoreT: 0, ramCd: 0 }; },
  travelTo(d) { if (wanted > 0) { toast('Town travel is unavailable during a police pursuit.'); return; } setWaypoint(d); },
  pause() { if (mobileControls?.mobile) { locked = false; mouseHeld = false; $('start').style.display = 'none'; } },
  resume() { requestGameControl(); }
});
townPlaces?.destinations?.push({name:'Ashford Charging Station',x:19.5,z:9});   // (chargers.js: the old empty lot)
// The bridge/Riverside were hand-built directly in this file, not through places.js's
// room() helper, so they never auto-registered on the travel map like everything else.
townPlaces.destinations.push({ name: 'Riverside (across the bridge)', x: BRIDGE_X, z: RIVERSIDE_Z0 + 40 });
townPlaces.destinations.push({ name: 'Ashford Capital', x: CAPITAL_CX, z: CAPITAL_Z0 + 10 });
capitalServiceBuildings=buildCapitalServices({cityHall:()=>society?.openHall(),scene,box,makeTex,interactables,sitSpots,toast,buyFood,groceries:name=>kitchen?.openGroceries(name),makePerson:makeHumanoid,civicBuildings,destinations:townPlaces.destinations});
blackMarket = buildBlackMarket({ openVehicleShop: (t, cats, place, o) => openVehicleShop(t, cats, place, o), openPropertyShop: kind => property?.openShop(kind), forgeLicence: id => { if (id === 'driving') { roadLaw.licence.held = true; roadLaw.licence.theory = true; roadLaw.licence.forged = true; roadLaw.licence.banned = false; } else licences.forge(id); }, hasLicence: id => id === 'driving' ? !!roadLaw?.licence.held : licences.has(id), scene, colliders, interactables, sitSpots, makePerson: makeHumanoid, animatePerson: (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt), makeTex, groundY, toast, raiseWanted, stats, destinations: townPlaces.destinations, openMenu: (name, items) => snackShop.open(name, 'black', items) });
statSources.push(blackMarket);
addEventListener('aw-clear-wanted', () => { wanted = 0; pursuitBackupCooldown = 0; });
spaceCentre=buildSpaceCentre({safeFence:fenceRect,colliders,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),playerPosition:()=>player.position,resume:()=>requestGameControl(),scene,box,makeTex,interactables,toast,destinations:townPlaces.destinations,canTravel:()=>!navy?.rider&&!intercityRail?.rider&&!adventureServices?.parachuting&&!spaceCentre?.rider&&!inCar&&!sitting&&!transport?.rider&&!metro?.rider&&!action&&wanted===0,moveTo(x,y,z){player.position.set(x,y,z);vy=0;pvel.set(0,0,0);swimming=false;}});
if(spaceCentre?.gate)accessPoints.push({...spaceCentre.gate,dir:[-1,0],name:'Space Centre gate'});
buildHotbar();
harbour = buildHarbour({scene,workMachine:registerWorkMachine,box,colliders,planeBlocks,interactables,makeTex,toast,makePerson:makeHumanoid,animatePerson:(h,moving,dt,pose)=>animateHumanoid(h,pose||null,moving,false,true,dt),playerPosition:()=>player.position,restrictedEntry:()=>raiseWanted(90),canEnter:()=>wanted===0,machineImpact:(from,dt)=>{if(!inCar)hurtPlayer(12,from,5);},
  boardShip(x,z){player.position.set(x,2.8,z);swimming=false;vy=0;pvel.set(0,0,0);toast('Aboard the moored cargo ship. Use Interact to return to the dock.');},
  returnDock(x,z){player.position.set(x,1.2,z);swimming=false;vy=0;pvel.set(0,0,0);}
});
townPlaces.destinations.push({name:'Ashford Port',x:-103,z:170});
interactables.push({pos:new THREE.Vector3(-153,0,231),r:3,label:'Climb dock ladder',action:()=>{player.position.set(-149,1.2,231);swimming=false;vy=0;toast('Climbed onto the dock.');}});
// Visible emergency ladder outside the fenced cargo yard.
for(const x of [-153.5,-152.5])box(.08,3,.08,x,-.2,231,0xd1bc58,false);
for(let y=-1.5;y<1.2;y+=.35)box(1,.06,.06,-153,y,231,0xd1bc58,false);
for(const pet of parkPets.filter(a=>a.kind==='dog').slice(0,2)){
  const h=makeHumanoid({outfit:0x547b83,hair:0x46382d,pants:0x303f50});pet.ownerHuman=h;pet.owner=h.root;h.root.position.copy(pet.home);pet.leash=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0x564638}));scene.add(pet.leash);
}
const companion=parkPets.filter(a=>a.kind==='dog')[2];
interactables.push({pos:companion.home.clone(),r:3,label:'Adopt companion dog',action:()=>{if(companion.owner){toast('Your companion dog follows you around town.');return;}companion.owner=player;companion.leash=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xa68752}));scene.add(companion.leash);toast('You adopted a dog. Your companion will follow you.');}});
harbourBridge=buildBridge({scene,box,colliders,planeBlocks,makeTex,camBlockers});
townPlaces.destinations.push({name:'Harbour bridge',x:220,z:85});
transport=buildTransport({fare:(n,what)=>payFare(n,what),fares:FARES,scene,box,makeTex,sitSpots,interactables,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),toast,
 tramTravelLimit(p,dir,distance,s){
  // a tram obeys its signals, and like a real tram driver it also brakes for anything standing on its track ahead
  // (a car stopped across the rails, a broken-down van): it used to run straight on and shove the car aside.
  let allowed=s.name==='Tram'?junctionControl.limitTravel(p,dir,distance,{kind:'tram',length:s.length}):distance;
  for(const v of vehicles){if(v.disabled||v.displayCar||v.carriedBy||Math.abs(v.group.position.y-p.y)>2)continue;const q=v.group.position,ahead=(q.x-p.x)*dir.x;
   if(ahead<=0||Math.abs(q.z-p.z)>1.35+(v.width||2)/2)continue;allowed=Math.min(allowed,Math.max(0,ahead-s.length/2-(v.length||4.4)/2-2));}
  return allowed;},
 canBoard:()=>!navy?.rider&&!intercityRail?.rider&&!adventureServices?.parachuting&&!inCar&&!sitting&&!action&&!swimming,firstPerson:()=>cameraView==='first',board(){action=null;vy=0;pvel.set(0,0,0);},
 carry(pos){player.position.copy(pos);},leave(pos){player.position.copy(pos);player.position.y=groundY(pos.x,pos.z);collide(player.position,.4);vy=0;pvel.set(0,0,0);}
});
urban=buildUrban({scene,box,camBlockers,planeBlocks,sitSpots,interactables,makeTex,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),toast,buyFood:()=>buyFood(12,15),destinations:townPlaces.destinations,busStops,busRoute:BUS_ROUTE,vehicles,playerPos:()=>player.position,volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')||80)/100))});
transport.update(0);urban.update(dayTime,0);
await startupStage(20,'Preparing streets and transport...');
const streetDesign=buildStreetDesign({scene,box,makeTex,addTrafficLight});
activeRoadUsers=buildActiveRoadUsers({makeVehicle,makePerson:makeHumanoid,controller:junctionControl,travelLimit:roadTravelLimit,groundY});
sewers=buildSewersAndOffices({scene,box,colliders,camBlockers,planeBlocks,sitSpots,interactables,makeTex,groundY,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),toast,destinations:townPlaces.destinations,playerPos:()=>player.position,
 canEnter:()=>!navy?.rider&&!intercityRail?.rider&&!adventureServices?.parachuting&&!inCar&&!transport?.rider&&!sitting&&!action,
 moveTo(x,y,z){action=null;swimming=false;vy=0;pvel.set(0,0,0);player.position.set(x,y,z);yaw=0;}
});
interactables.push({pos:new THREE.Vector3(TRAIN.x-13.6,CURB,TRAIN.z),r:3,label:'Claim special training ability',action:()=>{if(prog.level<5){toast('Reach level 5 to unlock support-skill quests.');return;}if(specialUnlocked){toast('Special training complete. Your SP ability is equipped.');return;}if(specialTrainingKills<5){toast('Special training: defeat 5 enemies. Progress '+specialTrainingKills+'/5.');return;}specialUnlocked=true;supportSkills?.grantPsychic();localStorage.setItem('specialUnlocked','true');buildHotbar();toast('Special training completed. Psychic Grip is now equipped in SP.');}});
buildControlSettings($('controlChoices'),controlPrefs,matchMedia('(pointer: coarse)').matches&&navigator.maxTouchPoints>0,()=>{for(const key in keys)keys[key]=false;mobileControls?.reset();mobileControls?.update();applyLayout();});
regionalEnvironment=buildRegionalEnvironment({forest,scene,box,makeTex,addTrafficLight,addBird,insideCollider,addLampSpot});
metro=buildMetro({fare:(n,what)=>payFare(n,what),fares:FARES,scene,box,colliders,camBlockers,interactables,sitSpots,makeTex,toast,groundY,
 makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),
 clearEntrance(rect){for(let i=0;i<lampSpots.length;i++){const p=lampSpots[i];if(p.x>rect.minX-.4&&p.x<rect.maxX+.4&&p.z>rect.minZ-.4&&p.z<rect.maxZ+.4){p.z=rect.maxZ+2;placeLampInstance(i,p);}}for(const b of buildings)if(b.alive&&b.x+b.w/2>rect.minX-.5&&b.x-b.w/2<rect.maxX+.5&&b.z+b.d/2>rect.minZ&&b.z-b.d/2<rect.maxZ){b.alive=false;b.redeveloped=true;for(const m of b.meshes||[]){m.visible=false;const i=camBlockers.indexOf(m);if(i>=0)camBlockers.splice(i,1);}for(const c of [b.collider,...(b.extraColliders||[])]){const i=colliders.indexOf(c);if(i>=0)colliders.splice(i,1);}for(const c of b.blocks||[]){const i=planeBlocks.indexOf(c);if(i>=0)planeBlocks.splice(i,1);}}},
 canEnter:()=>!navy?.rider&&!intercityRail?.rider&&!inCar&&!transport?.rider&&!metro?.rider&&!riding&&!sitting&&!action,
 playerPos:()=>player.position,firstPerson:()=>cameraView==='first',
 move(x,y,z,face){action=null;swimming=false;vy=0;pvel.set(0,0,0);player.position.set(x,y,z);if(Number.isFinite(face))yaw=face;},
 prepareRide(){action=null;vy=0;pvel.set(0,0,0);},carry(pos){player.position.copy(pos);}
});metro.update(0,0);
mobileControls = setupMobileControls({
  playing: () => locked && !roomChat.open && !worldMap?.open && !movieTv?.open && !npcConversations?.open && !society?.open && !worldIds?.isOpen && !infoMarkets?.open && !bankPanel?.open && !story?.open && !system?.open && !phone?.open && !adventureServices?.open && !supportSkills?.open && !cityServices?.open && !boardOpen && !settingsOpen && !layoutEditMode && document.getElementById('placesTravel')?.hidden !== false,
  key: (code, down) => { keys[code] = down; },
  look: (dx, dy) => { if (cine) return; lastLookAt = performance.now(); yaw -= dx * .005; pitch = clamp(pitch + dy * .005, cameraView === 'first' ? -1.4 : -.1, cameraView === 'first' ? 1.4 : 1.2); },
  interact, dash, psychic: psychicGrip, switchCharacter: switchChar, skill: useSkill, ultimate: useUlt,
  attack: down => { mouseHeld = down; if (down) m1(); },
  board: () => toggleBoard(true), settings: () => toggleSettings(true), pause: pauseMobileGame,
  preferences:()=>controlPrefs,
  state:()=>({driving:inCar||!!busRide||!!helipads?.flying||!!navy?.rider||!!intercityRail?.rider||!!cityServices?.rider||!!metro?.rider||!!transport?.rider,passenger:!!busRide||!!helipads?.flying||!!intercityRail?.rider||!!cityServices?.rider||!!spaceCentre?.rider||!!metro?.rider||!!transport?.rider,vehicleKind:driving?.kind||(navy?.rider?(navy.rider.sub?'submarine':'boat'):metro?.rider?'subway':transport?.rider?'transit':undefined),carMovement:activeDrivingControls.carMovement,manual:!transmissionAuto,gear,specialUnlocked,ultimate:stats.ult,ultimateUnlocked:prog.level>=ULT_UNLOCK_LEVEL,color:hex(characters[charIdx].fx),gateAvailable:!!(inspectedGate||nearestGate())}),
  shiftGear,gateInfo:()=>{const gate=inspectedGate||nearestGate();return gate?gateInfoHtml(gate):null;},resume:requestGameControl,layoutChanged:applyLayout,
  editingLayout: () => layoutEditMode
});
// BURIED PLACES: Poison Land and the ghost island (Boneharrow, with the Bone Crypt) are no longer out in the sea.
// They're kept for the story (the poison power user and the necromancer), buried deep under the ground where they
// stood: built as before, then moved into a hidden group far below the surface, with nothing of them left up top
// (no walls, no signs, no prompts, no monsters, no gates, no map entries, no road). Nothing runs in them. The admin
// still has their locations (admin tools > places).
const BURIED_DEPTH=500,buried=new THREE.Group();buried.name='Buried places';buried.position.y=-BURIED_DEPTH;buried.visible=false;scene.add(buried);
const buriedPlaces={places:[]};
function bury(build){const before=new Set(scene.children),dest=[];const r=build(dest);for(const o of [...scene.children])if(!before.has(o)&&o!==buried){scene.remove(o);buried.add(o);}for(const d of dest)buriedPlaces.places.push({...d,name:`${d.name} (buried underground)`});return r;}
const buriedBox=(w,h,d,x,y,z,c)=>box(w,h,d,x,y,z,c,false),noMonster=()=>({alive:false,root:new THREE.Object3D()});
buriedPlaces.poisonLand=bury(dest=>buildPoisonLand({scene,box:buriedBox,makeTex,colliders:[],bridgeY:BRIDGE_Y,interactables:[],toast,makeMonster:noMonster,removeEnemy(){},removeGate(){},createGate:o=>({...o}),destinations:dest,playerPosition:()=>player.position,inDungeon:()=>false,hurt(){}}));
buildMainlandStreets({scene});   // (the mainland streets Cinder Row's lanes join were never on the island: they stay at the surface)
buriedPlaces.ghostIsland=bury(dest=>buildGhostIsland({scene,box:buriedBox,interactables:[],toast,stats,destinations:dest,signboard,rand}));
await startupStage(35,'Preparing the countryside...');
buildHighlandForest({scene,colliders,insideCollider,groundY,addBird});
cityLife=buildCityLife({level:()=>prog.level,openSkills:()=>supportSkills?.show(true),scene,interactables,toast,islands:[...regionalEnvironment.islands],groundY,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),killCount:()=>monsterQuestKills,reward(gold,xp){stats.gold+=gold;gainXp(xp);},removeGate,createGate(o){const gm=makeGateMesh(0xa883ff),pos=new THREE.Vector3(o.x,0,o.z),rank=rankOf(o.level),gate=Object.assign(gm,{pos,level:o.level,rank,stars:rank+1,theme:o.theme,tier:tierOf(o.level),name:o.name,persistent:o.persistent,capitalGate:true});gm.group.position.copy(pos);gm.disc.userData.gate=gate;gates.push(gate);return gate;}});
supportSkills=createSupportSkills({level:()=>prog.level,counters:()=>({kills:monsterQuestKills,dungeons:supportCounters.dungeons,bosses:supportCounters.bosses}),toast,
changed(){specialUnlocked=!!supportSkills?.equipped;buildHotbar();if(alignmentUserId)try{localStorage.setItem('support:'+alignmentUserId,JSON.stringify({skill:supportSkills.snapshot(),counters:supportCounters,kills:monsterQuestKills}));}catch{}},
pause(){locked=false;mouseHeld=false;for(const key in keys)keys[key]=false;document.exitPointerLock();$('start').style.display='none';},resume(){if(!boardOpen&&!settingsOpen)requestGameControl();},
psychic:legacyPsychicGrip,effect(name,color){fxRing(player.position,color,4,.5);},
attack(range,damage,kb,cone){if(cone)hitCone(player.position,aimForward(),range,.25,new Set(),{dmg:damage,kb,up:1,stun:.7,heavy:true,from:player.position.clone()},3);else hitAround(player.position,range,new Set(),{dmg:damage,kb,up:2,stun:.7,heavy:true,from:player.position.clone()},3);},
heal(hp,energy){stats.hp=Math.min(maxHp(),stats.hp+hp);stats.energy=Math.min(100,stats.energy+energy);},
blink(distance){player.position.addScaledVector(aimForward().setY(0).normalize(),distance);collide(player.position,.4);player.position.y=groundY(player.position.x,player.position.z,player.position.y);},
gravity(range,damage){for(const e of enemies)if(e.alive&&e.kind==='monster'&&distXZ(e.root.position,player.position)<range)applyHit(e,{dmg:damage,from:player.position.clone(),kb:1,up:8,stun:2,heavy:true});},
sense(range){for(const e of enemies)if(e.alive&&e.kind==='monster'&&distXZ(e.root.position,player.position)<range){fxPillar(e.root.position,0xffea7b,1,4,1.5);e.glow=1;}},
controlTarget:()=>enemies.find(e=>e.alive&&e.kind==='monster'&&!e.superArmor&&distXZ(e.root.position,player.position)<12),
controlUpdate(e,dt){const target=enemies.filter(t=>t!==e&&t.alive&&t.kind==='monster').sort((a,b)=>distXZ(a.root.position,e.root.position)-distXZ(b.root.position,e.root.position))[0];if(!target)return;walkTowards(e,target.root.position,3,dt);animateHumanoid(e.h,null,true,false,true,dt);e.controlAttackCd=Math.max(0,(e.controlAttackCd||0)-dt);if(distXZ(e.root.position,target.root.position)<3&&!e.controlAttackCd){applyHit(target,{dmg:25,from:e.root.position.clone(),kb:2,up:0,stun:.3});e.controlAttackCd=1;}}
});
specialUnlocked=false;buildHotbar();
cityServices=buildCityServices({roadRoute:(a,b)=>roadRouter(a,b),openVehicleShop:(title,place)=>openVehicleShop(title,CAR_CATS,place),colliders,destinations:townPlaces.destinations,upgradeCar:v=>detailVehicle(v,'luxury'),firstPerson:()=>cameraView==='first',scene,box,makeTex,makePerson:makeHumanoid,makeVehicle,groundY,interactables,toast,
canBoard:()=>!navy?.rider&&!intercityRail?.rider&&!adventureServices?.parachuting&&!cityServices?.rider&&!inCar&&!sitting&&!riding&&!dungeon&&!action&&!transport?.rider&&!metro?.rider&&!spaceCentre?.rider,
pay(price,what){return payFare(price,what||'Payment',true);},
board(){action=null;vy=0;pvel.set(0,0,0);},carry:p=>player.position.copy(p),leave(p){player.position.copy(p);player.position.y=groundY(p.x,p.z,p.y);collide(player.position,.4);vy=0;},
pause(){locked=false;mouseHeld=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl,
waypoint(name,x,z){setWaypoint({name,x,z});},attractions:name=>townPlaces.destinations.filter(d=>name==='Capital'?/capital|capitol|museum|government/i.test(d.name):name==='Poison Land'?/poison/i.test(d.name):name==='Riverside'?/riverside|bridge/i.test(d.name):/market|airport|port|clock|park|school/i.test(d.name)).slice(0,12),
addSeat(x,z){box(3,.15,.7,x,.7,z,0x6b5846,false);box(3,.6,.1,x,1,z+.3,0x6b5846,false);sitSpots.push({x,z,seatY:.8,yaw:Math.PI,label:'Sit at transport hub'});},
resolve:resolveRoadMovement,
travelLimit:roadTravelLimit,
redSignal(p,target){const dir=target.clone().sub(p).setY(0).normalize();return junctionControl.limitTravel(p,dir,1,{length:4.2})<.01;},
makeProfession(role,x,z,bounds){const h=makeHumanoid({outfit:/Scientist|Doctor/.test(role)?0xe2e7e9:/Imam|Sufi|priest|monk|Rabbi|minister|Theologian/.test(role)?0x98886b:0x526c81,hair:0x46362a,pants:0x2e3c4a});h.root.position.set(x,groundY(x,z),z);const node=nearestCorner(h.root.position,bounds);h.root.position.copy(cornerPos(node));h.root.position.y=groundY(h.root.position.x,h.root.position.z);const next=nextCorner(node,null,bounds);{const a=cornerPos(next);h.root.position.lerp(a,0.12+Math.random()*0.76);h.root.position.y=groundY(h.root.position.x,h.root.position.z);}const e=makeEnemy({kind:'npc',labelName:role,h,root:h.root,radius:.35,height:1.9,maxHp:50,flashMats:h.flashMats,profession:role,ped:{state:'wander',node:next,prev:node,target:cornerPos(next),speed:1.2,panicT:0,waitT:0,stop:null,bus:null,bounds}});peds.push(e);return e;}
});
onlinePlayers=createOnlineAvatars({classLook:index=>characters[index]?{outfit:characters[index].color,hair:characters[index].hair}:null,camera,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),dispose:disposeObj,position:()=>player.position,active:()=>onlinePlayReady&&!!hosting.room,firstPerson:()=>cameraView==='first',local:()=>({name:playerUsername||'Guest',alignment:playerAlignment()})});
worldAudio=createWorldAudio({volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')??80)/100)),state:()=>({playing:locked,position:player.position,birds,weather:weatherState,driving:inCar,speed:driving?.speed||0,swimming,airborne:!onGround,indoor:!!spaceCentre?.inSpace||!!metro?.underground||!!sewers?.underground||!!inCivicInterior,lava:Math.hypot(player.position.x-155,player.position.z-520)<35})});
for(let z=BRIDGE_Z0;z<BRIDGE_Z1;z+=8)if(z<GAP0||z>=GAP1)planeBlocks.push({minX:BRIDGE_X-BRIDGE_HALF_W,maxX:BRIDGE_X+BRIDGE_HALF_W,minZ:z,maxZ:z+8,bottom:BRIDGE_Y-.5,top:BRIDGE_Y+.25});
for(const side of [1,-1]){const b={minX:BRIDGE_X-BRIDGE_HALF_W,maxX:BRIDGE_X+BRIDGE_HALF_W,minZ:side===1?GAP0:(GAP0+GAP1)/2,maxZ:side===1?(GAP0+GAP1)/2:GAP1,bottom:BRIDGE_Y-.5,top:BRIDGE_Y+.4,side};liftPlaneBlocks.push(b);planeBlocks.push(b);}
bridgeTraffic=buildBridgeTraffic({makeVehicle,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),groundY,harbourHeight:z=>z>728?.28:harbourBridge.heightAt(z),vehicles,resolve:resolveRoadMovement,liftWarning:()=>bridgeLiftState!=='down'});
const equippedGun=new THREE.Group();P.armR.pivot.add(equippedGun);equippedGun.position.copy(P.armR.end.position);equippedGun.rotation.x=1;mesh(new THREE.BoxGeometry(.12,.12,.65),0x293541,equippedGun).position.z=.25;mesh(new THREE.BoxGeometry(.1,.22,.14),0x394853,equippedGun).position.y=-.08;equippedGun.visible=false;holdOnBody(equippedGun,'hand');playerHolding=()=>swordGrip.visible||equippedGun.visible;
adventureServices=buildAdventureServices({licensed:id=>licences.has(id),licenceCheck:(id,c,who)=>licences.check(id,c,who),openLicences:name=>licences.open(name),illegalPurchase:()=>raiseWanted(60),showEquipment(id){swordGrip.visible=id==='sword'||!id&&!!origin?.weapon;equippedGun.visible=id==='pistol'||id==='rifle';equippedGun.scale.setScalar(id==='rifle'?1.5:1);},scene,box,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),sign:signboard,destinations:townPlaces.destinations,interactables,playerPosition:()=>player.position,toast,
pause(){locked=false;mouseHeld=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl,counters:()=>({kills:monsterQuestKills,dungeons:supportCounters.dungeons}),pay(price,what){return payFare(price,what||'Payment',true);},reward(gold,xp){stats.gold+=gold;gainXp(xp);},changed(){saveSolo();},
repair(price){const car=vehicles.find(v=>isRoadVehicle(v)&&!v.disabled&&!v.noSteal&&distXZ(v.group.position,player.position)<12);if(!car){toast('Bring an operational car within 12 metres of the shop.');return;}if(stats.gold<price){toast('Not enough gold.');return;}stats.gold-=price;car.health=100;applyVehicleCondition(car);toast('Vehicle repaired. Full power and steering restored.');},
swordAttack(){hitCone(player.position,aimForward(),5,.1,new Set(),{dmg:35,kb:5,stun:.5,from:player.position.clone(),lethal:true},3);},
shoot(range,damage){lastPlayerGunshot=performance.now();const origin=at(player.position,1.5),dir=aimShot(range),ray=new THREE.Raycaster(origin,dir,.1,range),obstacle=ray.intersectObjects(camBlockers,true)[0],limit=obstacle?.distance??range;
 const objects=[...enemies.filter(e=>e.alive&&!e.hidden).map(e=>({entity:e,position:at(e.root.position,1),radius:(e.radius||.4)+.4})),...vehicles.filter(v=>!v.disabled).map(v=>({vehicle:v,position:at(v.group.position,.8),radius:v.radius||2}))];
 const target=objects.map(o=>{const delta=o.position.clone().sub(origin),along=delta.dot(dir),side=delta.clone().addScaledVector(dir,-along).length();return {...o,along,side};}).filter(o=>o.along>0&&o.along<limit&&o.side<o.radius).sort((a,b)=>a.along-b.along)[0];
 const end=origin.clone().addScaledVector(dir,target?.along??limit),tracer=new THREE.Line(new THREE.BufferGeometry().setFromPoints([origin,end]),new THREE.LineBasicMaterial({color:0xffe29a}));scene.add(tracer);setTimeout(()=>disposeObj(tracer),90);worldAudio?.impact(6);if(target?.entity)applyHit(target.entity,{dmg:damage,kb:2,stun:.2,from:origin,lethal:true});else monsterEnvironmentDamage(end,damage,1,true);
},
walk(h,target,speed,dt){const d=target.clone().sub(h.root.position).setY(0),distance=d.length();if(distance>.5){h.root.position.addScaledVector(d.normalize(),Math.min(distance,speed*dt));h.root.rotation.y=Math.atan2(d.x,d.z);collide(h.root.position,.4);}h.root.position.y=groundY(h.root.position.x,h.root.position.z,h.root.position.y);},
makeRaidMonster(pos){const e=makeMonster('demon',8,pos);e.npcRaid=true;return e;},raidHit(e,damage){applyHit(e,{dmg:damage,kb:1,from:e.root.position.clone().add(new THREE.Vector3(0,0,1)),police:true,fromPlayer:false});},removeEnemy
});
const regionalTransportContext={fare:(n,what)=>payFare(n,what),fares:FARES,scene,box,sign:signboard,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),destinations:townPlaces.destinations,interactables,planeBlocks,
 canBoard:()=>!navy?.rider&&!intercityRail?.rider&&!cityServices?.rider&&!spaceCentre?.rider&&!metro?.rider&&!transport?.rider&&!inCar&&!sitting&&!action&&!dungeon&&!adventureServices?.parachuting,
 prepare(){action=null;swimming=false;vy=0;pvel.set(0,0,0);},move(p){player.position.copy(p);vy=0;pvel.set(0,0,0);swimming=false;},carry:p=>player.position.copy(p),toast,
 addSeat(x,z,y){box(3,.15,.7,x,y+.65,z,0x69727c,false);box(3,.6,.1,x,y+1,z+.3,0x69727c,false);sitSpots.push({x,z,seatY:y+.75,yaw:Math.PI,label:'Sit at railway station'});}};
navy=buildNavy({...regionalTransportContext,colliders,input:()=>locked?{forward:keys.KeyW?1:0,back:keys.KeyS?1:0,left:keys.KeyA?1:0,right:keys.KeyD?1:0,dive:keys.ShiftLeft||keys.ShiftRight?1:0,surface:keys.Space?1:0}:{forward:0,back:0,left:0,right:0,dive:0,surface:0},water:(x,z,h,l,w)=>waterFootprint(x,z,h,l,w,navigableSea),clearPassage:(v,next)=>shipCanAdvance({x:v.g.position.x,z:v.g.position.z,length:v.length},next.x,BRIDGE_X,GAP0,GAP1,bridgeLiftAngle)});
military = buildMilitary({ scene, colliders, interactables, civicBuildings, makePerson: o => makeHumanoid(o), animatePerson: (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt), makeTex, toast, burst, fxSphere, statSources, destinations: townPlaces.destinations,
  playerPos: () => player.position, playerRig: () => P,
  addAircraft: a => makeAircraft(a),
  makeTank(x, z, ry) { const v = makeVehicle('tank', 0x4f5a3a); v.group.position.set(x, .2, z); v.group.rotation.y = ry; v.ai = { parked: true }; v.militaryHome = new THREE.Vector3(x, .2, z); v.militaryYaw = ry; v.noSteal = true; v.stealable = true; v.military = true; return v; },
  // a walking mech you can climb into and drive (W/S to walk, A/D to turn, click to fire its autocannons)
  makeMech(group, parts) { const v = { kind: 'mech', group, wheels: [], speed: 0, radius: 2.4, length: 3.4, maxSpeed: 7, ai: { parked: true }, passengers: null, noSteal: true, stealable: true, military: true, mech: parts }; vehicles.push(v); return v; },
  wearOnBody, realBody: () => true });
// the military's spaceships: the Air Force Space Wing at Eastern Command (space-wing.js)
spaceWing = buildSpaceWing({ scene, colliders, interactables, makeTex, toast, makePerson: o => makeHumanoid(o), addSpaceship: o => makeSpaceship(o),
  alert: () => militaryAlert, wanted: () => wanted, target: () => (inCar && driving ? driving.group.position : player.position),
  hurt: (d, from) => hurtPlayer(d, from, 0, 'Shot by an Air Force Space Wing patrol ship'),
  resisting: () => performance.now() < resistingUntil, firstHit: (a, b) => firstHit(a, b), groundY: (x, z) => groundY(x, z, 0),
  burst: (p, n, cols) => burst(p, n, cols, 5, 0.12, 0.35, 8, 1), explode: p => { burst(p, 40, [0xff9a3a, 0xffd36a, 0x555555], 10, 0.2, 0.6, 14, 1); shake = Math.max(shake, 0.6); worldAudio?.impact?.(10); },
  news: t => society?.news(t), onShipHit: () => { resistingUntil = performance.now() + 90000; raiseWanted(Math.max(150, wanted + 30)); } });
// Where a straight line first runs into a building or a wall (for shots from the sky): null if it's clear
function firstHit(a, b) {
  let best = 1, hit = false;
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
  const test = (x0, x1, y0, y1, z0, z1) => {
    let t0 = 0, t1 = best;
    for (const [o, d, lo, hi] of [[a.x, dx, x0, x1], [a.y, dy, y0, y1], [a.z, dz, z0, z1]]) {
      if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) return; continue; }
      let u = (lo - o) / d, v = (hi - o) / d; if (u > v) [u, v] = [v, u];
      t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return;
    }
    if (t0 < best) { best = t0; hit = true; }
  };
  const mnX = Math.min(a.x, b.x), mxX = Math.max(a.x, b.x), mnZ = Math.min(a.z, b.z), mxZ = Math.max(a.z, b.z);
  for (const B of buildings) if (B.alive && B.x + B.w / 2 > mnX && B.x - B.w / 2 < mxX && B.z + B.d / 2 > mnZ && B.z - B.d / 2 < mxZ) test(B.x - B.w / 2, B.x + B.w / 2, -1, B.top ?? 10, B.z - B.d / 2, B.z + B.d / 2);
  for (const c of colliders) if (c.circleRadius == null && c.maxX > mnX && c.minX < mxX && c.maxZ > mnZ && c.minZ < mxZ) { const base = c.baseYAt ? c.baseYAt((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2) : 0; test(c.minX, c.maxX, base - 0.5, base + 3, c.minZ, c.maxZ); }
  return hit ? a.clone().lerp(b, best) : null;
}
shipyard = buildShipyard({ scene, colliders, interactables, makeTex, openShop: (title, cats, place) => openVehicleShop(title, cats, place), destinations: townPlaces?.destinations, makePerson: o => makeHumanoid(o) });
buildVehicleDealers({ openVehicleShop, scene, colliders, interactables, makeTex, makePerson: o => makeHumanoid(o), makeVehicle, makeHelicopter, makeAircraft, toast, money: () => stats.gold, sign: signboard, groundY, destinations: townPlaces.destinations,
  shopPanel: (title, items) => snackShop.open(title, 'dealer', items), registerOwned: v => cityServices?.ownedCars?.push(v) });
drivingSchool = buildDrivingSchool({ scene, colliders, interactables, makeTex, makePerson: o => makeHumanoid(o), makeVehicle, groundY, get roadLaw() { return roadLaw; }, toast, sign: signboard, destinations: townPlaces.destinations, playerPos: () => player.position,
  money: () => stats.gold, spend: n => { stats.gold = Math.max(0, stats.gold - n); }, enterVehicle: v => { if (inCar) exitVehicle(); player.position.copy(v.group.position); enterVehicle(v); }, exitVehicle: () => exitVehicle(), isDriving: v => inCar && driving === v });
ridge = buildRidge({ scene, makeTex, interactables, sitSpots, toast, destinations: townPlaces.destinations });
tunnel = buildTunnel({ scene, colliders, camBlockers, makeTex, destinations: townPlaces.destinations });   // Sunset Ridge Tunnel, beside the road over the top
// Mansion basements: one lower level (cinema, bar, gym, bowling, pool, car park) reached by a lift in every mansion
roomDoors = createRoomDoors({ scene, colliders, interactables });   // hinged doors inside the mansions and their basement
basements = createMansionBasements({ doors: roomDoors, scene, colliders, interactables, sitSpots, poolZones, planeBlocks, makeTex, toast: m => toast(m),
  makeVehicle: (k, c, st) => makeVehicle(k, c, st), removeVehicle: v => { const i = vehicles.indexOf(v); if (i >= 0) vehicles.splice(i, 1); },
  teleport: (x, y, z, look) => { if (inCar) exitVehicle(true); if (sitting) toggleSit(null); player.position.set(x, y, z); vy = 0; pvel.set(0, 0, 0); if (look != null) yaw = look; },
  driveAway: v => { cityServices?.ownedCars?.push(v); enterVehicle(v); },
  workout: () => { stats.energy = clamp(stats.energy - 10, 0, 100); stats.clean = Math.max(0, (stats.clean ?? 60) - 20); gainXp(2); }, gainXp: n => gainXp(n),
  drink: () => { stats.hunger = Math.min(100, stats.hunger + 3); }, pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); },
  freeMouse: on => { if (on) { setFreeMouse(true); locked = true; document.exitPointerLock(); $('mouseHint').style.display = 'none'; } else { setFreeMouse(false); if (!boardOpen && !settingsOpen) requestGameControl(); } },   // (the game keeps running while you use a panel: bowling, an instrument)
  routine: (steps, done) => startRoutine(steps, done), stopRoutine: () => stopRoutine(false), lockRoutine: on => { if (routine) routine.locked = on; }, lookFrom: (pos, at) => { camOverride = pos ? { pos, at } : null; }, playerPos: () => player.position });
hills = buildHills({ doors: roomDoors, scene, basement: spec => basements.add(spec), colliders, civicBuildings, interactables, makeTex, toast, destinations: townPlaces.destinations, playerPos: () => player.position, sitSpots, planeBlocks, chore: (k, o) => doChore(k, o), sleep: () => sleep() });
homeBuilder = createHouseBuilder({ scene, workMachine: registerWorkMachine, colliders, interactables, sitSpots, planeBlocks, poolZones, doors: roomDoors, makeTex, toast: m => toast(m), sign: signboard, destinations: townPlaces.destinations,
  money: () => stats.gold, spend: n => { stats.gold = Math.max(0, stats.gold - n); }, pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); },
  sleep: () => sleep(), chore: (k, o) => doChore(k, o), eat: n => { stats.hunger = Math.min(100, stats.hunger + n); }, rest: n => { stats.energy = clamp(stats.energy + n, 0, 100); }, rebuild: () => rebuildSolidProps(),
  makePerson: o => makeHumanoid(o), animatePerson: (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt), hours: () => (dayTime * 24 + 6) % 24, placeNear: (x, z) => placeNear(x, z),
  view: () => ({ x: player.position.x, y: player.position.y, z: player.position.z, yaw }),
  landCheck: (x, z) => {   // can a house go here? (for picking your own spot)
    if (Math.hypot(x - DOME.x, z - DOME.z) > PLAY_R - 25) return "it's too close to the edge of the dome";
    if (isSeaWater(x, z, 0)) return "there's water there";
    if (isRoadAt(x, z)) return "there's a road in the way";
    if (Math.abs(groundY(x, z, 0)) > 0.4) return "the ground isn't flat";
    for (const c of collidersAround(x, z, 1)) if (x > c.minX - 0.5 && x < c.maxX + 0.5 && z > c.minZ - 0.5 && z < c.maxZ + 0.5) return 'something is already built there';
    return null; } });   // Maple Fields: design and build your own house
estate = buildEstate({ doors: roomDoors, scene, basement: spec => basements.add(spec), colliders, camBlockers, planeBlocks, poolZones, interactables, sitSpots, makeTex, toast, civicBuildings, destinations: townPlaces.destinations,
  makePerson: o => makeHumanoid(o), animatePerson: (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt), makeVehicle: (k, c, st) => makeVehicle(k, c, st),
  sweep: (...a) => doorSweep(...a), blocked: by => doorBlocked(by), chore: (k, o) => doChore(k, o), sleep: () => sleep(),
  eat: (n, cost, msg) => { stats.hunger = Math.min(100, stats.hunger + n); toast(msg); }, rest: (n, msg) => { stats.energy = clamp(stats.energy + n, 0, 100); toast(msg); },
  workout: () => { stats.energy = Math.max(0, stats.energy - 8); gainXp(3); toast('🏋️ A proper session on the treadmill and the weights. +3 XP'); } });
conditions = createConditions({ buildings, collapse: b => collapseBuilding(b, false), toast, playerPos: () => player.position,
  nearVehicle: () => { let best = null, bd = 3.2; for (const v of vehicles) { if (v.disabled || !isRoadVehicle(v)) continue; const d = distXZ(v.group.position, player.position); if (d < bd) { bd = d; best = v; } } return best; } });
for (const b of buildings) if (b.x > HOME.minX - 2 && b.x < HOME.maxX + 2 && b.z > HOME.minZ - 2 && b.z < HOME.maxZ + 2) { b.quality = 'solid'; b.ageYears = 0; }   // your own house is new and well built
for (const b of civicBuildings) if (b.minX != null && b.minX < HOME.maxX && b.maxX > HOME.minX && b.minZ < HOME.maxZ && b.maxZ > HOME.minZ) b.noDoor = true;   // your house has its own door
doors = buildDoors({ scene, buildings: civicBuildings, colliders, groundY, makeTex, sweep: doorSweep, blocked: doorBlocked, playerPos: () => player.position, hourNow: () => (6 + dayTime * 24) % 24 });
property = createProperty({ scene, buildings: civicBuildings, market, interactables, toast, colliders, groundY, sign: signboard, makePerson: o => makeHumanoid(o), narrows: NARROWS,
  money: () => stats.gold, spend: n => { stats.gold = Math.max(0, stats.gold - n); }, earn: n => { stats.gold += n; }, playerPos: () => player.position, day: () => reconstructionDays,
  wanted: () => wanted, clearWanted: () => { wanted = 0; }, raiseWanted, timeSkip: f => { dayTime = (dayTime + f) % 1; } });
// Online rooms: visit other players' houses (knock, or break in — the owner can report you).
houseVisits = createHouseVisits({ send: p => roomChat.sendGame(p), online: () => !!roomChat.connected, myId: () => roomChat.self, owned: () => property?.snapshot() || [],
  toast, raiseWanted: n => { raiseWanted(n); careers?.convict('Reported for breaking into a home'); }, enter: b => enterCivicBuilding(b), menu: (title, items) => snackShop.open(title, 'visit', items) });
navyCrew = addNavyCrew({ scene, interactables, makePerson: o => makeHumanoid(o), toast, dock: { x: -306, z: 292, y: navy?.base?.y ?? 0.15 } });
intercityRail=buildIntercityRail({...regionalTransportContext,colliders,sitSpots,makeTex,playerPosition:()=>player.position,resume:()=>{if(!boardOpen&&!settingsOpen)requestGameControl();}});
for(let i=0;i<3;i++){const v=makeVehicle('car',0x526847);detailVehicle(v,'military');v.group.position.set(286+i*7,.2,-238);v.ai={parked:true};}
for(const v of cityServices.traffic)if(v.kind==='car'&&(v.group.position.z>640&&v.group.position.x<500))detailVehicle(v,'luxury');
regionalFacilities=buildRegionalFacilities({...regionalTransportContext,prepareSite(x,z,w,d){for(const b of buildings)if(b.alive&&Math.abs(b.x-x)<(b.w+w)/2&&Math.abs(b.z-z)<(b.d+d)/2){b.alive=false;b.redeveloped=true;for(const m of b.meshes||[])m.visible=false;for(const [list,item]of [[colliders,b.collider],[planeBlocks,b.planeBlock],...(b.extraColliders||[]).map(c=>[colliders,c])]){const i=list.indexOf(item);if(i>=0)list.splice(i,1);}for(const block of b.blocks||[]){const i=planeBlocks.indexOf(block);if(i>=0)planeBlocks.splice(i,1);}}},civicBuildings,fence:fenceRect,reception:()=>{if(wanted>0)arrestPlayer();else toast('Police reception: reporting desk, patrol office and custody suite.');},addPolice(x,z,yaw=0){const v=makeVehicle('police',0xf5f6fa);v.group.position.set(x,groundY(x,z),z);v.group.rotation.y=v.stationYaw=yaw;v.stationHome=v.group.position.clone();v.ai={parked:true,cruise:12,ramCd:0,stopTimer:0};}});
// Everyone in town gets a mind of their own, a shared city brain, and an elected government (society.js).
society=createSociety({reputation,
  // how you look to someone deciding what to do about you (instinct.js), and what happens when they come to settle a score
  threat:()=>({power:Math.min(1,.12+prog.level*.025+(isVillain?.15:0)),armed:playerHolding(),police:vehicles.some(v=>v.kind==='police'&&!v.disabled&&distXZ(v.group.position,player.position)<35),busy:!!(inCar||dungeon||sitting||routine||stats.hp<=0||npcConversations?.open)}),
  payback:({e,friend})=>{for(const x of [e,friend])if(x){x.ped.state='brawl';x.ped.brawlT=16;}},
  peds:()=>peds,isRoad:(x,z)=>isRoadAt(x,z),scene,toast,civicBuildings,groundY,playerPosition:()=>player.position,dayTime:()=>dayTime,
  gold:()=>stats.gold,addGold:n=>{stats.gold+=n;},walk:(e,t,sp,dt)=>walkTowards(e,t,sp,dt),animate:(e,pose,moving,run,dt)=>animateHumanoid(e.h,pose,moving,run,e.onGround,dt),
  resumeWander:e=>{const s=e.ped;s.state='wander';s.node=nearestCorner(e.root.position,s.bounds);s.prev=null;s.target=cornerPos(s.node);},
  arrest:(e,done)=>arrestPed(e,done),idOf:o=>worldIds?.idOf(o),notebook:()=>story?.notebook()||[],lead:()=>story?.lead(),playerSurname:()=>playerUsername||'Newcomer',companyReports:()=>infoMarkets?.companyReports(),archive:()=>infoMarkets?.archive(),
  petitions:()=>worldWatch?.list||[],note:t=>worldWatch?.note(t),
  cityAt:p=>skyCity?.cityAt(p.x,p.z,p.y??0)?'Skyhaven':deepCity?.cityAt(p.x,p.z,p.y??0)?'Deephaven':poisonLand?.onIsland(p.x,p.z)?'Poison Land':p.x>=120&&p.z>=640?'Capital':p.z>=600?'Riverside':p.x>=600?'Poison Land':'Ashford',
  assets:()=>(property?.worth?.()||0)+(cityServices?.ownedCars?.length||0)*8000,level:()=>prog.level,
  brokenLamps:()=>{const out=[];for(let i=0;i<lampSpots.length;i++)if(lampBroken[i]&&distXZ(lampSpots[i],player.position)<80)out.push({i,p:lampSpots[i]});return out;},fixLamp,
  askAtlas:async(question,state)=>{if(!navigator.onLine)return null;const r=await fetch('/api/atlas',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question,state})});return r.ok?(await r.json()).answer:null;},
  research:async(topic,city,name)=>{if(!navigator.onLine)return null;const r=await fetch('/api/citizen-research',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({topic,city,name})});return r.ok?r.json():null;},
  built:id=>innovationsBuilt.push(buildProject(id,{scene,groundY,lamps:()=>lampSpots,
    corners:()=>{const out=[];for(const b of [MAIN_BOUNDS,CAPITAL_BOUNDS])for(let bx=b.bx0;bx<=b.bx1;bx++)for(let bz=b.bz0;bz<=b.bz1;bz++)for(const sx of [-1,1])for(const sz of [-1,1]){const p=cornerPos({bx,bz,sx,sz});if(!blockedAt(p.x+sx*1.3,p.z+sz*1.3,.5))out.push({x:p.x,z:p.z,ox:sx,oz:sz});}return out;},
    openLand:n=>{const out=[];for(let a=0;a<Math.PI*2&&out.length<n;a+=.11)for(const R of [360,420,480]){const x=Math.cos(a)*R,z=Math.sin(a)*R;if(Math.hypot(x-170,z-150)>1300||isSeaWater(x,z)||isRoadAt(x,z)||blockedAt(x,z,9,null,false)||out.some(o=>Math.hypot(o.x-x,o.z-z)<60))continue;out.push({x,z});woodland?.clear(x,z,12);break;}return out;}})),
  pause(){locked=false;mouseHeld=false;for(const code in keys)keys[code]=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl});
// residents at their desks, dinner tables and benches (seated-residents.js), drawn from the residents not walking the streets
seatedResidents=createSeatedResidents({sitSpots,makePerson:o=>makeHumanoid(o),animate:(h,moving,dt,pose)=>animateHumanoid(h,pose||null,moving,false,true,dt),citizens:()=>society.citizens,citizenOf:e=>society.citizenOf(e),peds:()=>peds,hour:()=>(6+dayTime*24)%24,
  playerSeat:()=>sitting?activeSitSpot:null,playerPos:()=>player.position,groundY,skip:s=>s.x>=HOME.minX&&s.x<=HOME.maxX&&s.z>=HOME.minZ&&s.z<=HOME.maxZ});
npcConversations=createNpcConversations({sexOf:name=>sexOfName(name)||sexOfTitle(name)||(REAL_BODIES?people.sexNear(player.position.x,player.position.z):null),listen:cb=>voice?.listenOnce(cb),converse:e=>society?.converse(e),
  // what you say is heard (instinct.js): insults, threats, a robbery, a dare, an apology, a kind word
  hear:(e,text)=>society?.hearts.hear(e,text),
  // residents' own words (api/resident-talk.js): online only; who they are, and where and when you are talking
  ai:async q=>{if(!navigator.onLine)return null;const r=await fetch('/api/resident-talk',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(q)});if(!r.ok)return null;return (await r.json()).reply||null;},
  profile:e=>society?.profileFor?.(e),setting:()=>({time:['night','early morning','morning','midday','afternoon','evening','night'][Math.floor((dayTime%1)*7)]||'day',weather:weatherState,where:(()=>{let n='',d=150;for(const p of townPlaces.destinations){const k=Math.hypot(p.x-player.position.x,p.z-player.position.z);if(k<d){d=k;n=p.name;}}return n?'near '+n:'';})()}),
  act(e,d){if(d.act==='calm')return;if(d.kind==='challenge'&&d.act==='punch')e.agreedUntil=performance.now()+45000;
    if(d.gold){stats.gold+=d.gold;toast(`They hand over ${d.gold} gold.`);}
    npcActs(e,d.act);if(d.kind==='robbery'&&Math.random()<.5)reactBystanders(player.position,true);},nameOf:e=>society?.knownName(e),people:()=>peds,scene,interactables,playerPosition:()=>player.position,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')??80)/100)),pause(){locked=false;mouseHeld=false;for(const code in keys)keys[code]=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl});
// Residents report what breaks the laws of the world: Rule Keepers fix it, the Lawgiver hears of it (world-watch.js).
// What the nation's progress looks like: the ATLAS base, its robots, the temple dig, self-driving cars (atlas-world.js).
await startupStage(50,'Preparing residents and city services...');
atlasWorld=buildAtlasWorld({scene,groundY,S:society.state,colliders,planeBlocks,interactables,vehicles:()=>vehicles,openTab:t=>society.openTab(t),makePerson:o=>makeHumanoid(o),animate:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt)});
// Every building, house, road tile, block, resident, vehicle and the player gets a unique ID (world-ids.js).
const idBlocks=[];for(const [city,b] of [['Ashford',MAIN_BOUNDS],['Riverside',RIVERSIDE_BOUNDS],['Capital',CAPITAL_BOUNDS]])for(let bx=b.bx0;bx<=b.bx1;bx++)for(let bz=b.bz0;bz<=b.bz1;bz++)idBlocks.push({city,bx,bz});
let idNewRoads=null;
// the town's own creatures (outside the parks' lists): each gets an ID the first time the registry looks
const townWildlife=()=>{const out=[];const one=(o,key,owner,pos,where)=>{const s=ANIMALS[key];if(!s)return;o.idInfo??={cls:'CRE',kind:s.kind,mat:s.code,owner,seed:`town:${key}:${out.length}`,maker:owner==='WLD'?'wild':'a resident\'s pet',name:`${s.common} (${s.scientific})${where?', '+where:''}`,get pos(){return pos();}};out.push(o.idInfo);};
  ducks.forEach(d=>one(d,'duck','WLD',()=>d.g.position,'the Ashford Park pond'));squirrels.forEach(q=>one(q,'squirrel','WLD',()=>q.g.position));bees.forEach(b=>one(b,'bee','WLD',()=>b.m.position));
  butterflies.forEach(b=>one(b,{0xffe66d:'brimstone',0x74b9ff:'commonblue',0xffffff:'smallwhite'}[b.m.material.color.getHex()]||'peacockfly','WLD',()=>b.m.position));parkPets.forEach(a=>one(a,a.kind,'RES',()=>a.g.position));
  for(const b of birdLife.birds)one(b,b.kind,'WLD',()=>b.g.position);return out;};
const idExtra=[{cls:'BLD',kind:'AIB',mat:'GLS.STL',owner:'GOV',seed:'atlas-base',maker:'Westhaven Builders',name:'ATLAS national AI base',pos:{x:80,z:922}},{cls:'BLD',kind:'TMP',mat:'STN',owner:'GOV',seed:'temple-dig',maker:'the First Kings (ancient)',name:'Ancient temple dig',pos:{x:-147,z:-357}},{cls:'BLD',kind:'GEN',mat:'STL.CON',owner:'GOV',seed:'waste-centre',maker:'Westhaven Builders',name:'Waste & Recycling Centre',pos:{x:283,z:-411}}];
// The IDs are for the AI and the back end, not for players: only the owner (open the game once with ?owner) gets the hidden registry view.
const isOwner=()=>{try{if(/[?&]owner\b/.test(location.search))localStorage.setItem('aw.owner','1');return localStorage.getItem('aw.owner')==='1';}catch{return false;}};
// THINGS WITH IDs that aren't buildings, vehicles or people already (world-ids.js): the work machines, the trams,
// trains and the regional flight, the metro and intercity trains, the helicopters waiting on helipads, every traffic
// light, the phone charger at home. Each is handed over as its own object, so its ID stays the same for good.
const MACHINE_ID = { excavator: ['MCH', 'EXC', 'STL'], 'road crew excavator': ['MCH', 'EXC', 'STL'], 'road roller': ['MCH', 'RLR', 'STL'], 'asphalt paver': ['MCH', 'PAV', 'STL'], forklift: ['MCH', 'FRK', 'STL'],
  'dump truck': ['VEH', 'TRK', 'STL'], 'cement mixer lorry': ['VEH', 'TRK', 'STL'], 'line-painting truck': ['VEH', 'TRK', 'STL'], 'road crew van': ['VEH', 'VAN', 'STL'] };
let worldThingList = null;
function worldThings() {
  const out = [];
  for (const m of workMachines) { const [cls, kind, mat] = MACHINE_ID[m.name] || ['MCH', 'EXC', 'STL']; m._wt ??= { obj: m, cls, kind, mat, owner: /^port/.test(m.machineId) ? 'GOV' : /^home/.test(m.machineId) ? 'REQ' : 'GOV', seed: 'machine:' + m.machineId, name: m.name[0].toUpperCase() + m.name.slice(1), maker: /^roadcrew/.test(m.machineId) ? 'Westhaven Highways' : /^port/.test(m.machineId) ? 'the port authority' : 'the building contractor', pos: () => m.group.getWorldPosition(new THREE.Vector3()) }; out.push(m._wt); }
  if (!worldThingList) {   // the fixed ones: made once
    worldThingList = [];
    for (const s of [...(transport?.services || []), transport?.airport].filter(Boolean)) worldThingList.push({ obj: s, cls: 'VEH', kind: s === transport.airport ? 'PLN' : s.name === 'Tram' ? 'TRM' : 'TRN', mat: 'STL.GLS', owner: 'GOV', seed: 'transit:' + s.name, name: s.name, maker: 'Westhaven Transit', pos: () => s.g.position });
    if (metro?.train) worldThingList.push({ obj: metro.train, cls: 'VEH', kind: 'TRN', mat: 'STL.GLS', owner: 'GOV', seed: 'metro:train', name: 'Subway train', maker: 'Westhaven Transit', pos: () => metro.train.g.getWorldPosition(new THREE.Vector3()) });
    if (intercityRail?.train) worldThingList.push({ obj: intercityRail.train, cls: 'VEH', kind: 'TRN', mat: 'STL.GLS', owner: 'GOV', seed: 'intercity:train', name: 'Intercity train', maker: 'Anthos Rail', pos: () => intercityRail.train.getWorldPosition(new THREE.Vector3()) });
    for (const p of helipads?.pads || []) if (p.heli) worldThingList.push({ obj: p.heli, cls: 'VEH', kind: 'HEL', mat: 'STL.GLS', owner: p.owner === 'government' ? 'GOV' : 'RES', seed: 'helipad:' + p.name, name: (p.owner === 'government' ? 'Government helicopter at ' : 'SkyLink charter helicopter at ') + p.name, maker: 'Kestrel Air', pos: () => p.heli.getWorldPosition(new THREE.Vector3()) });
    for (const t of trafficLights) worldThingList.push({ obj: t, cls: 'PRD', kind: 'TLT', mat: 'STL.GLS', owner: 'GOV', seed: `tl:${Math.round(t.root.position.x)},${Math.round(t.root.position.z)},${Math.round((t.root.rotation?.y || 0) * 10)}`, name: 'Traffic light', maker: 'Westhaven Highways', pos: () => t.root.position });
    if (homeCharger) worldThingList.push({ obj: homeCharger, cls: 'PRD', kind: 'CHG', mat: 'PLS.CPR', owner: 'PLR', seed: 'charger:home', name: 'Phone charger (living-room socket)', maker: 'Cryptic', pos: () => homeCharger.position });
  }
  return [...out, ...worldThingList];
}
const numberPlates=createNumberPlates(THREE);   // every road vehicle's world ID on its back plate (number-plates.js)
worldIds=createWorldIds({plate:(v,e)=>{if(PLATED.has(e.kind)&&!v.mech&&v.kind!=='mech')numberPlates.set(v,e.id);},isOwner,THREE,scene,trees:()=>woodland?[...forest.trees,...woodland.near.filter(t=>!t.cut)]:forest.trees,plants:()=>LIFE.plants,plantId,species:k=>PLANTS[k],belongings:()=>society?.goods?.items()||[],firms:()=>society?.firms?.list()||[],whereIs:c=>{const e=peds[c.id];return e&&!e.hidden?e.root.position:null;},grass:()=>GRASS_TUFTS?(grass?.tufts?.()||[]):[],isRoad:(x,z)=>isRoadAt(x,z),blockedAt:(x,z,r,trees=true)=>blockedAt(x,z,r,null,trees),interactables:()=>interactables,
  reportBug:(cat,pos,ids,words)=>worldWatch?.report(cat,new THREE.Vector3(pos.x,0,pos.z),{ids,words}),player:()=>player,driving:()=>driving,peds:()=>peds,vehicles:()=>vehicles,buildings:()=>buildings,civicBuildings:()=>civicBuildings,houses:()=>houses,blocks:()=>idBlocks,
  roads:()=>{if(!idNewRoads&&roadCrew)idNewRoads=roadCrew.NEW_ROADS.map(n=>({minX:n.r[0],maxX:n.r[1],minZ:n.r[2],maxZ:n.r[3],name:n.name,byBots:true}));return [...roadRectList,...(idNewRoads||[])];},
  things:()=>worldThings(),extra:()=>[...idExtra,...(wilds?.ids||[]),...(shipyard?.ids||[]),...(spaceWing?.ids||[]),...(skyCity?.ids||[]),...(deepCity?.ids||[]),...LIFE.things,...(phone?.devices?.()||[]),...townWildlife(),...innovationsBuilt.map((b,i)=>(b.idInfo??={cls:'BLD',kind:'GEN',mat:'STL.PLS',owner:'BOT',seed:'innovation:'+b.group.name,maker:'the residents',name:b.group.name.replace('innovation:',''),pos:null}))],
  citizenOf:e=>society?.citizenOf(e),monsters:()=>enemies.filter(e=>e.kind==='monster'),cops:()=>vehicles.filter(v=>v.ai?.officer?.e).map(v=>v.ai.officer.e),robots:()=>atlasWorld?.robots()||[],
  pause(){locked=false;mouseHeld=false;for(const code in keys)keys[code]=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl});
// every purchase, uniform, worn-out shirt and pram goes on the thing's record (belongings.js → world IDs)
society?.goods?.onChange((it,what,c)=>worldIds?.note(it.id,what,c,it));
// Information is bought: the Info Market (legal) in Ashford Central Market and the dark web terminal in the Narrows (info-markets.js).
infoMarkets=createInfoMarkets({controversy:t=>society?.history?.L.controversies.push(t),scene,colliders,interactables,makePerson:o=>makeHumanoid(o),groundY,narrows:NARROWS,player:()=>player,peds:()=>peds,citizenOf:e=>society?.citizenOf(e),remember:(c,t)=>society?.remember(c,t),
  gold:()=>stats.gold,addGold:n=>{stats.gold+=n;},raiseWanted,fame:()=>society?.state?.fame||0,news:(t,i)=>society?.news(t,i),setWaypoint,
  secretPlaces:()=>[{name:'the ancient temple dig',x:-147,z:-382},{name:'the ATLAS base',x:80,z:897},{name:'the hidden peak',x:-345,z:1015},{name:'the Narrows black market',x:NARROWS.x,z:NARROWS.z},{name:'the north border checkpoint',x:170,z:-1180}],
  pause(){locked=false;mouseHeld=false;for(const code in keys)keys[code]=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl});
// the bank: savings, loans and shares for the player (bank-panel.js, money.js)
bankPanel=createBankPanel({scene,colliders,interactables,makePerson:o=>makeHumanoid(o),money:()=>society?.money,canOpen:()=>locked&&!society?.open&&!worldMap?.open&&!infoMarkets?.open,stock:()=>society?.goods?.stock().phn||0,takeStock:()=>{const st=society?.goods?.stock();if(st)st.phn-=1;},cpi:()=>(society?.state?.econ2?.cpi||100)/100,news:()=>society?.state?.news||[],record:(id,what,item)=>worldIds?.note(id,what,{id:-1,name:'The player'},{...item,slot:'phone',maker:'Atlas Dynamics'}),gold:()=>stats.gold,addGold:n=>{stats.gold+=n;},assets:()=>(property?.worth?.()||0)+(cityServices?.ownedCars?.length||0)*8000,save:()=>society?.save?.(),
  pause(){locked=false;mouseHeld=false;for(const code in keys)keys[code]=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl});
function openMap(){if(!infoMarkets||infoMarkets.hasMap())return worldMap?.show();toast("🗺️ You don't have a map. Buy one at the Info Market in Ashford Central Market, or use a travel board.");}
// The story nobody tells you (story.js): the truth beyond the mountains, the ways to it, and the ways out.
const storyPause=()=>{locked=false;mouseHeld=false;for(const code in keys)keys[code]=false;document.exitPointerLock();$('start').style.display='none';};
story=createStory({sheltered:()=>!!yabatan?.inside(player.position),S:society.state,DOME,scene,interactables,player:()=>player,teleport:teleportPlayer,raiseWanted,toast,setWaypoint,makeMonster:(t,l,p)=>makeMonster(t,l,p),
  achieve:t=>society.lives.achieve(null,t),history:(what,why)=>society.history.record('story',what,why,{player:true}),controversy:t=>society.history.L.controversies.push(t),controversies:()=>society.history.L.controversies.length,
  office:()=>society.gov.P.office,inParty:()=>society.gov.P.party!=null,isHunter:()=>!!hunterGuilds?.licensed,wanted:()=>wanted,isNight:()=>dayTime>0.55&&dayTime<0.95,
  friendWith:jobs=>society.citizens.some(c=>!c.dead&&(c.bond||0)>=55&&jobs.includes(c.job)),
  addItem:(name,icon)=>{inventory.push({name,icon});renderInventory?.();},countItem:name=>inventory.filter(i=>i.name===name).length,
  takeItem:name=>{const i=inventory.findIndex(x=>x.name===name);if(i<0)return false;inventory.splice(i,1);renderInventory?.();return true;},
  eat:n=>{stats.hunger=Math.min(100,stats.hunger+n);},hurt:(n,why)=>{stats.hp-=n;},
  flying:()=>inCar&&driving&&driving.kind==='plane'?driving:null,crash:v=>crashPlane(v),
  director:async q=>{if(!navigator.onLine)return null;const r=await fetch('/api/story-director',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(q)});return r.ok?r.json():null;},
  pause:storyPause,resume:requestGameControl});
// The System (system.js): Story Mode's quests, levels and death rules. The story text is fetched from a locked table.
// Cryptic: the phone everyone carries (phone.js). The torch, taxi, map, career and city hall live on it now.
// Phone messages: people you know, and players in your room. People reply in their own time (a few seconds).
function phoneContacts(){
  const out=[{id:'kassim',name:`${RENT.landlord} (landlord)`,icon:'🏠',about:'Your landlord in Cinder Row'},{id:'mama-ade',name:"Mama Ade",icon:'🍲',about:"The corner shop in Cinder Row"},{id:'police',name:'Ashford Police (non-emergency)',icon:'👮',about:'Report something, ask for help'}];
  try{if(roomChat.connected)for(const p of roomChat.people())out.push({id:'p:'+p.id,name:p.name,icon:'🧑',player:true,pid:p.id,about:'In your room right now'});}catch{}
  return out;
}
function phoneSend(c,text){
  if(c.player){if(!roomChat.connected){toast('Not connected to your room right now.');return;}roomChat.sendGame({kind:'dm',to:c.pid,text}).catch(()=>toast('The message didn\'t send.'));return;}
  const t=text.toLowerCase(),any=a=>a[Math.floor(Math.random()*a.length)];let reply;
  if(c.id==='kassim')reply=/rent|pay|owe|money/.test(t)?`Rent is ${RENT.amount} gold every ${RENT.every} days. Pay on time or it's ${RENT.lateFee} extra.`:/fix|broken|leak|water|light|repair/.test(t)?any(["I'll send someone. Next week. Maybe.","It worked fine when you moved in.","Fix it yourself, it's cheaper."]):any(["What now?","If this is about the rent, just pay it.","I'm busy. Make it quick.","Don't call me after 9."]);
  else if(c.id==='mama-ade')reply=/food|hungry|eat|rice|bread|menu/.test(t)?"Come to the hatch, my dear. Rice and beans is 3 gold, bread is 1.":/open|time|close/.test(t)?"I'm open from early till late. Knock if the hatch is down.":any(["God bless you. Come by, I'll put the kettle on.","Eh! Long time. You're eating well?","Mind yourself out there tonight."]);
  else if(c.id==='police')reply=wanted>0?"We know who you are. Hand yourself in at the nearest station and it'll go easier.":/report|crime|stole|attack|help|robbed/.test(t)?"Thank you for your report. An officer will look into it. If it's an emergency, get somewhere safe.":any(["Ashford Police. How can we help?","Noted. Stay safe.","For emergencies, get to a police station or a hospital."]);
  if(reply)setTimeout(()=>phone?.receive(c,reply),1800+Math.random()*3500);
}
// THE PHONE'S CAMERA: what the lens sees, live in the Camera app and when you take the picture. The rear camera looks out
// from your eyes the way your view faces (drag the viewfinder to aim, zoom in or out); the selfie camera is held out at
// arm's length in front of your face, looking back at you (drag to swing it round you, or raise and lower it).
// It draws into a corner of the game's canvas and copies that out. The live viewfinder does it in the game's own frame,
// just before the game view is drawn over it (so it costs no extra frame); the shutter does it at once and redraws.
const phoneLens = new THREE.PerspectiveCamera(62, 3 / 4, 0.05, 3000), _lensSize = new THREE.Vector2();
// A MAP ON THE PHONE (the Taxi app): the real city seen straight down from above, north at the top. Drawn in the game's
// frame like the camera viewfinder (lensJob), with the fog pushed back so the ground shows.
const mapLens = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 2000);
function phoneMapShot({ x, z, span }, out, restore = true) {
  const r = renderer, pr = r.getPixelRatio(), fog = scene.fog, fn = fog?.near, ff = fog?.far; r.getSize(_lensSize);
  const k = Math.min(1, _lensSize.x / out.width, _lensSize.y / out.height), w = Math.floor(out.width * k), h = Math.floor(out.height * k), half = span / 2, ar = out.height / out.width;
  try {
    mapLens.left = -half; mapLens.right = half; mapLens.top = half * ar; mapLens.bottom = -half * ar;
    mapLens.position.set(x, 600, z); mapLens.up.set(0, 0, -1); mapLens.lookAt(x, 0, z); mapLens.layers.mask = camera.layers.mask; mapLens.updateProjectionMatrix();
    if (fog) { fog.near = 5000; fog.far = 6000; }
    for (const c of clouds) { c._mv = c.visible; c.visible = false; }   // (a clear view of the ground, no clouds in the way)
    r.setScissorTest(true); r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.render(scene, mapLens);
    out.getContext('2d').drawImage(r.domElement, 0, r.domElement.height - h * pr, w * pr, h * pr, 0, 0, out.width, out.height);
    return true;
  } catch { return false; }
  finally { for (const c of clouds) if (c._mv != null) { c.visible = c._mv; c._mv = null; } if (fog) { fog.near = fn; fog.far = ff; } r.setScissorTest(false); r.getSize(_lensSize); r.setViewport(0, 0, _lensSize.x, _lensSize.y); if (restore) try { r.render(scene, camera); } catch { } }
}
let lensJob = null, lensLive = null;   // (one viewfinder frame to draw; or the camera filming a video, every frame)
function phoneLensShot({ selfie = false, turn = 0, tilt = 0, zoom = 1 } = {}, out, restore = true) {
  if (!out) return false;
  const r = renderer, pr = r.getPixelRatio(), vis = player.visible; r.getSize(_lensSize);
  const k = Math.min(1, 640 / out.width, _lensSize.x / out.width, _lensSize.y / out.height), w = Math.floor(out.width * k), h = Math.floor(out.height * k);   // (rendered no bigger than the screen)
  try {
    if (selfie && !inCar) {
      const head = at(player.position, swimming ? 0.25 : 1.55), a = player.rotation.y + turn;   // (swimming, you're lying in the water)
      phoneLens.position.set(head.x + Math.sin(a) * 0.75, head.y + 0.12 + tilt * 0.5, head.z + Math.cos(a) * 0.75);
      phoneLens.lookAt(head.x, head.y - 0.05, head.z);
      player.visible = true;
    } else {
      const y = yaw + turn, p = clamp((cameraView === 'first' ? pitch : 0) + tilt, -1.3, 1.3);
      const fwd = new THREE.Vector3(-Math.sin(y) * Math.cos(p), -Math.sin(p), -Math.cos(y) * Math.cos(p));
      if (inCar) phoneLens.position.copy(camera.position); else phoneLens.position.copy(at(player.position, 1.62)).addScaledVector(fwd, 0.3);
      phoneLens.lookAt(phoneLens.position.clone().add(fwd));
      player.visible = false;   // (the lens is at your eyes)
    }
    phoneLens.fov = 62 / Math.max(1, zoom); phoneLens.aspect = w / h; phoneLens.layers.mask = camera.layers.mask; phoneLens.updateProjectionMatrix();
    r.setScissorTest(true); r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.render(scene, phoneLens);
    const src = r.domElement; out.getContext('2d').drawImage(src, 0, src.height - h * pr, w * pr, h * pr, 0, 0, out.width, out.height);
    return true;
  } catch { return false; }
  finally { player.visible = vis; r.setScissorTest(false); r.getSize(_lensSize); r.setViewport(0, 0, _lensSize.x, _lensSize.y); if (restore) try { r.render(scene, camera); } catch { } }
}
playersFm=createPlayersFm({client:supabase,signedIn:()=>!!registryUserId,admin:()=>isAdmin,toast:m=>toast(m),pause:()=>pauseForPanel(),resume:()=>{if(!boardOpen&&!settingsOpen)requestGameControl();}});
interactables.push({pos:new THREE.Vector3(100,.2,1119),r:4,label:'Players FM: put your own song on the radio',action:()=>playersFm.desk()});
radio=window.cedalRadio=createRadio({players:playersFm,toast:m=>toast(m),inCar:()=>inCar&&!!driving&&isRoadVehicle(driving),volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')??80)/100)),player:()=>player.position,
  pause:()=>pauseForPanel(),resume:()=>{if(!boardOpen&&!settingsOpen)requestGameControl();}});
phone=createPhone({openMusic:()=>radio.open('phone'),reportToLawgiver:(words,kind,photos)=>worldWatch?.note(words,kind,photos),myReports:()=>(worldWatch?.list||[]).filter(r=>r.cat==='note'),contacts:()=>phoneContacts(),sendMessage:(c,text)=>phoneSend(c,text),where:()=>player.position,userId:()=>soloUserId||registryUserId||'guest',stats,toast,pause:()=>pauseForPanel(),resume:()=>requestGameControl(),premium:()=>isAdmin,
  torch:{on:()=>flashlightOn,toggle:()=>toggleFlashlight()},
  // the Security app (phone-security.js): the city's people, your bank account, the police
  citizens:()=>society?.citizens||[],whereIs:c=>{const e=c&&c.id<peds.length?peds[c.id]:null;return e&&e.alive!==false&&!e.hidden?e.root.position.clone():null;},
  savings:()=>society?.state?.money?.player?.savings||0,takeSavings:n=>{const M=society?.state?.money?.player;if(!M)return 0;const t=Math.max(0,Math.min(M.savings||0,n));M.savings=(M.savings||0)-t;return Math.round(t);},
  reportFraud:c=>society?.justice?.charge(c,'fraud',{witnesses:[{reliability:.9,why:'the phone security log'}]}),waypoint:d=>setWaypoint(d),
  mapView:(view,out,done)=>{lensJob=covered=>{const ok=phoneMapShot(view,out,covered);done?.(ok);};},
  // the Taxi app books like a ride app (city-services.js): places to go, a price, the driver, cancelling
  places:()=>townPlaces.destinations.filter(d=>Number.isFinite(d.x)&&Number.isFinite(d.z)&&Math.hypot(d.x-170,d.z-150)<3000).map(d=>({name:d.name,x:d.x,z:d.z,d:Math.hypot(d.x-player.position.x,d.z-player.position.z)})),
  taxiQuote:d=>cityServices?.quote(player.position.clone(),new THREE.Vector3(d.x,0,d.z)),taxiBook:d=>cityServices?.book(player.position.clone(),new THREE.Vector3(d.x,0,d.z),d.name),taxiCancel:()=>cityServices?.cancel(),taxiRide:()=>cityServices?.ride()||{phase:'none'},
  taxis:()=>(cityServices?.taxis||[]).map(c=>({x:c.v.group.position.x,z:c.v.group.position.z,yaw:c.v.group.rotation.y,city:c.city?.name||'',mine:!!c.called,arrived:!!c.arrived,free:!c.v.stolen&&!c.v.disabled&&!c.riderNPC&&!c.called,eta:cityServices.eta?.(c)||0})),
  playerXZ:()=>({x:player.position.x,z:player.position.z,yaw:inCar&&driving?driving.group.rotation.y:player.rotation.y}),
  lensLive:(o,out,fps=30)=>{if(!o){lensLive=null;return;}let last=0;lensLive=covered=>{const t=performance.now();if(t-last<1000/fps-4)return;last=t;phoneLensShot(o,out,covered);};},gameCanvas:()=>renderer.domElement,openTV:()=>movieTv?.show(),
  lens:(o,out,now)=>{if(now)return phoneLensShot(o,out);const opts={...o};lensJob=covered=>phoneLensShot(opts,out,covered);return true;},  snap:()=>{try{renderer.render(scene,camera);const src=renderer.domElement,c=document.createElement('canvas'),w=640,h=Math.round(640*src.height/src.width);c.width=w;c.height=h;c.getContext('2d').drawImage(src,0,0,w,h);return c.toDataURL('image/jpeg',0.82);}catch{return null;}},
  openMap:()=>worldMap?.show(),callTaxi:()=>cityServices?.callTaxi(player.position.clone()),openCareer:()=>careers?.openCareer(),openCityHall:()=>society?.openHall(),available:k=>k==='suit'?!!military?.owned:k==='system'?!!system?.active():k==='owner'?isOwner():k==='admin'?isAdmin:false,openAdminTools:()=>adminTools?.open(),toggleSuit:()=>{if(!military?.toggleSuit())toast('Your exosuit can\'t come right now.');},openSystem:()=>system?.toggle(),openWorldIds:()=>{if(isOwner())worldIds?.open();},
  calendar:()=>seasons?.calendar,calendarOn:d=>calendarFor(d),weather:()=>WEATHER_LABEL[weatherState],forecast:()=>weatherForecast(),
  notices:()=>notices,unreadNotices:()=>unreadNotices,seenNotices:()=>{unreadNotices=0;noticeBadge();},gameTime:()=>{const h=(dayTime*24+6)%24;return String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60)).padStart(2,'0');},
  news:()=>(society?.state?.news||[]).map(n=>n.text),quests:()=>system?.quests?.()||[],
  openBanking:()=>{if(!bankPanel?.phone)return false;bankPanel.openPhone();return true;}});
// The System's voice (system-voice.js): an OpenAI voice, fetched once per line and kept on this device
systemVoice=createSystemVoice({volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')||80)/100)),onSpeak:sec=>systemOrb?.talk(sec+0.3)});
storyVoice=createSystemVoice({who:'story',volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')??80)/100))});   // reads the opening film out loud
// The admin's tools (admin-tools.js): the ` key, the System window or the phone. Everything used to test the game.
function adminToolsSetUp() {
  const fwd = () => ({ x: -Math.sin(yaw), z: -Math.cos(yaw) });   // the way the camera looks
  const here = () => inCar && driving ? driving.group.position : player.position;
  const near = (list, r) => list.filter(o => o.d < r).sort((a, b) => a.d - b.d)[0]?.o;
  adminTools = createAdminTools({ toast,
    canOpen: () => isAdmin && soloMode && !phone?.open && !system?.open && !boardOpen && !settingsOpen,
    pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); },
    where: here, places: () => townPlaces?.destinations || [],
    teleport: (x, z) => { if (inCar) exitVehicle(true); const y = groundY(x, z, 2); player.position.set(x, y + 0.05, z); vy = 0; },
    makeVehicleHere: (kind, colour, style, getIn) => {
      const p = here(), f = fwd(), v = makeVehicle(kind, colour, style); if (!v) return 'Could not make that vehicle.';
      const x = p.x + f.x * 6, z = p.z + f.z * 6; v.group.position.set(x, groundY(x, z, p.y + 1) + (v.group.position.y || 0), z); v.group.rotation.y = Math.atan2(f.x, f.z);
      v.owned = true; v.ai = null; v.speed = 0; if (isRoadVehicle(v) || v.kind === 'bicycle') cityServices?.ownedCars?.push(v);
      if (getIn) { if (inCar) exitVehicle(true); enterVehicle(v); }
      return `🚗 Made a ${v.carStyle ? v.carStyle + ' ' : ''}${v.kind} in front of you${getIn ? ', and you\'re in it' : ''}.`;
    },
    wantedLevel: () => wanted, setWanted: t => { if (t <= 0) { wanted = 0; return; } wanted = t; pursuitBackupCooldown = 0; policeLastSeen.copy(here()); requestPoliceBackup(); },
    hour: () => Math.floor((dayTime * 24 + 6) % 24), setHour: h => { dayTime = ((((h - 6 + 0.02) / 24) % 1) + 1) % 1; },   // (a minute past the hour, so it reads as that hour)
    weather: () => weatherState, setWeather: w => { weatherState = w; weatherT = 900; $('weatherBadge').textContent = WEATHER_LABEL[w]; },
    crash: () => { const p = here(), v = near(vehicles.filter(v => v !== driving && !v.disabled && !v.exploded && isRoadVehicle(v) && !v.serviceUnit && v.group.visible).map(o => ({ o, d: distXZ(o.group.position, p) })), 120);
      if (!v) return 'No car near enough to crash.'; explodeVehicle(v, false); return `💥 A car crashed ${Math.round(distXZ(v.group.position, p))} m away. A tow truck will come for the wreck.`; },
    taxi: () => cityServices?.callTaxi(here().clone()),
    ambulance: () => { const p = here(), e = near(peds.filter(e => e.alive && !e.hidden && e.ped?.state === 'wander').map(o => ({ o, d: distXZ(o.root.position, p) })), 80);
      if (!e) return 'Nobody near enough to help.'; e.ped.state = 'down'; e.ped.helperAssigned = true; dispatchAmbulance(e); return `🚑 Someone collapsed ${Math.round(distXZ(e.root.position, p))} m away; an ambulance is coming.`; },
    tow: () => { const p = here(), v = near(vehicles.filter(v => (v.exploded || v.crashed || v.disabled) && v.group.visible).map(o => ({ o, d: distXZ(o.group.position, p) })), 300);
      if (!v) return 'No wreck nearby.'; dispatchTowTruck(v); return `🛻 A tow truck is on its way to the wreck ${Math.round(distXZ(v.group.position, p))} m away.`; },
    heal: () => { stats.hp = maxHp(); stats.energy = 100; stats.hunger = 100; stats.clean = 100; },
    god: () => adminGod, toggleGod: () => { adminGod = !adminGod; adminMaxed = false; try { localStorage.setItem('adminGod', adminGod ? '1' : '0'); } catch { } },
    flying: () => adminFlying, toggleFly: () => { if (!adminGod) { adminGod = true; adminMaxed = false; } adminFlying = !adminFlying; vy = 0; },
    edit: () => adminEdit?.toggle(true), home: () => { if (!adminEstate) return; if (inCar) exitVehicle(true); player.position.set(adminEstate.home.x, CURB, adminEstate.home.z); vy = 0; } });
}
// Something was deleted, moved or copied with the admin's Edit power: every part of the game that keeps its own picture
// of the world catches up at once, so the world behaves the way it now looks.
// traffic lights: a junction with none of its signals left standing (deleted with Edit, or knocked down by a car) is an
// ordinary crossroads: nobody waits at a red light that isn't there
function refreshSignals() {
  const standing = o => { if (!o.visible) return false; let p = o; while (p.parent) { p = p.parent; if (!p.visible) return false; } return p === scene; };
  const lit = new Map(); for (const t of trafficLights) if (t.junction) lit.set(t.junction, lit.get(t.junction) || standing(t.root));
  for (const [j, on] of lit) j.off = !on;
}
function adminWorldChanged(objs) {
  const attached = o => { if (!o.visible) return false; let p = o; while (p.parent) p = p.parent; return p === scene; };
  scene.updateMatrixWorld(true);
  // what you and the vehicles bump into (benches, bollards, signs, posts...): gone where it was, solid where it is now
  solidProps.refresh(objs, scene, { skip: new Set([player, ...vehicles.map(v => v.group)]), groundY: (x, z, y) => groundY(x, z, y), colliders, stairs: stairRamps.map(r => ({ minX: r.x0, maxX: r.x1, minZ: r.z0, maxZ: r.z1 })), seats: sitSpots });
  // the road map cars, taxis and the police steer by: a road strip goes where its piece of road went
  for (const root of objs) root.traverse(m => { if (!m.isMesh) return; for (const r of roadRectsByMesh.get(m) || []) roadIndexRemove(r); roadRectsByMesh.delete(m); if (attached(root)) { const r = roadRectOf(m); if (r) roadIndexAdd(r); } });
  refreshSignals();
  // the level crossing: with both barriers gone, traffic no longer stops for it
  xing.removed = xing.arms.length > 0 && xing.arms.every(a => !attached(a.pivot));
}
// The admin's Edit power (admin-edit.js): B, then right-drag a crop box over the world to move, copy or delete what's in it
adminEdit=createAdminEdit({THREE,scene,camera,canvas:renderer.domElement,toast,
  canStart:()=>isAdmin&&soloMode&&!mobileControls?.mobile&&locked&&!boardOpen&&!settingsOpen&&!phone?.open&&!system?.open,
  why:()=>!isAdmin?'Only the admin has the Edit power.':!soloMode?'Edit works in your own game, not in an online room.':mobileControls?.mobile?'Edit needs a laptop or a mouse.':'Close what is open first, then press B.',
  freeMouse:on=>setFreeMouse(on),userId:()=>soloUserId,driving:()=>driving,
  buildings:()=>buildings,forest:()=>forest,vehicles:()=>vehicles,peds:()=>peds,colliders:()=>colliders,colliderMoved,planeBlocks:()=>planeBlocks,camBlockers:()=>camBlockers,interactables:()=>interactables,sitSpots:()=>sitSpots,
  skip:()=>[player,camera,driving?.group],
  // the world's edits on the server (world-edits.sql): everyone reads them, only the admin can change them
  shared:{fetch:async()=>{const r=await Promise.race([supabase.from('world_edits').select('data').eq('id','world').maybeSingle(),new Promise(res=>setTimeout(()=>res(null),8000))]);if(!r||r.error)return undefined;return r.data?.data||null;},
    push:async data=>{const r=await supabase.rpc('world_edits_save',{p_data:data});if(r.error)throw r.error;}},makeVehicle:(k,c,st)=>makeVehicle(k,c,st),changed:objs=>adminWorldChanged(objs),idEdited:(o,what,gone)=>worldIds?.edited(o,what,gone),
  roomDoors:()=>roomDoors,entranceDoors:()=>doors,walkIns:()=>walkIns,worldIdOf:o=>worldIds?.idOf(o),glow:m=>glowMats.push(m),
  near:(x,y,z,r)=>{const p=inCar&&driving?driving.group.position:player.position;if(Math.abs(p.y-y)<3.5&&Math.hypot(p.x-x,p.z-z)<r)return true;for(const v of vehicles)if(!v.disabled&&Math.abs(v.speed||0)>0.3&&Math.abs(v.group.position.y-y)<3.5&&Math.hypot(v.group.position.x-x,v.group.position.z-z)<r)return true;return false;}});
adminToolsSetUp();
// In the opening film you're the camera, so your body is hidden; a mark that shows you (the reflection at the
// mirror) stands you at the basin facing the glass, and the camera looks past your head into it.
let cinemaFov=0;
function cinemaBody(show){if(!cinemaFov)cinemaFov=camera.fov;camera.fov=show?40:cinemaFov;camera.updateProjectionMatrix();if(!show){player.visible=false;return;}const e=homeRooms.spots.end;player.position.set(e.x,HOME_Y,e.z);vy=0;yaw=Math.atan2(-e.facing.x,-e.facing.z);player.rotation.y=Math.atan2(e.facing.x,e.facing.z);player.visible=true;}
system=createSystem({awaken:awakenBlood,gameDays:()=>reconstructionDays,injured:()=>{stats.hp=Math.max(1,Math.round(maxHp()*0.08));},bullySpot:()=>bully?.spot(),setWaypoint,systemVoice,storyVoice,mood:(m,s)=>systemOrb?.feel(m,s),onOpen:()=>{systemOrb?.talk(3.5);},userId:()=>soloUserId||'guest',
  admin:{on:()=>isAdmin,god:()=>adminGod,edit:()=>adminEdit?.toggle(true),tools:()=>adminTools?.open(),goHome:()=>{if(!adminEstate)return;if(inCar)exitVehicle(true);player.position.set(adminEstate.home.x,CURB,adminEstate.home.z);vy=0;toast('🏛 Home: Xenos Estate.');},toggleGod:()=>{adminGod=!adminGod;adminMaxed=false;try{localStorage.setItem('adminGod',adminGod?'1':'0');}catch{}toast(adminGod?'🛠 God mode on.':'🛠 God mode off: you can get hurt, hungry and tired again.');},revive:async()=>{await supabase.rpc('story_run_revive');},levelUp:()=>{gainXp(Math.max(1,xpToNext()-prog.xp));},
    questions:async()=>{const r=await supabase.rpc('dev_queries_open');if(r.error)throw r.error;return r.data||[];}},
  // the opening plays like a film: the camera moves through the home, the player can't control anything,
  // and when it ends the player is standing where the last shot was (at the bathroom mirror), not outside
  // (each page that opening-acts.js knows is acted; any other page, or all of them if the cast can't be made, uses the marks)
  cinema:{
    prepare:()=>openingActs?.prepare(),
    act(key,i,page){const was=openingActs?.acting(),secs=openingActs?.play(key,i,page)||0;if(was&&!secs&&cutCam){const s0=homeRooms.spots[cutCam.name].at(-1);cutCam.pos.copy(s0.to);cutCam.look.copy(s0.look);cutCam.steps=[];cinemaBody(homeRooms.spots[cutCam.name].body);}return secs;},
    beat(from,to){openingActs?.beat(from,to);},
    // (it opens on the first page's mark, already there: the Story Mode opening starts at the bathroom mirror)
    start(first){const name=homeRooms.spots[first]?first:'ceiling',s0=homeRooms.spots[name].at(-1),v=o=>new THREE.Vector3(o.x,o.y,o.z);cutCam={pos:v(s0.to),look:v(s0.look),steps:[],walked:0,name};cinemaBody(homeRooms.spots[name].body);document.body.classList.add('cinema');},
    // a new mark: walk its steps. The same mark twice in a row stays put. busy() says whether it's still walking.
    shot(name){const sp=homeRooms.spots[name];if(!cutCam||!sp||cutCam.name===name)return;cutCam.name=name;cutCam.steps=sp.map(x=>({...x,opened:false}));cinemaBody(sp.body);},
    busy(){return !!cutCam?.steps.length;},
    // skipping ahead: finish the current walk at once (doors on the way still open)
    finish(){if(!cutCam)return;const last=cutCam.steps.at(-1);for(const x of cutCam.steps)if(x.open)homeRooms.openDoor(x.open);if(last){cutCam.pos.set(last.to.x,last.to.y,last.to.z);cutCam.look.set(last.look.x,last.look.y,last.look.z);}cutCam.steps=[];cutCam.hold=0;},
    end(){openingActs?.end();if(cinemaFov){camera.fov=cinemaFov;camera.updateProjectionMatrix();cinemaFov=0;}const e=homeRooms.spots.end;player.position.set(e.x,HOME_Y,e.z);vy=0;yaw=Math.atan2(-e.facing.x,-e.facing.z);pitch=0;cutCam=null;player.visible=true;document.body.classList.remove('cinema');releaseHeldToasts();},
  },
  // the server keeps the run and the death wait, so clearing the browser can't restart or skip them (signed-in players)
  server:{start:async()=>registryUserId?(await supabase.rpc('story_run_start')).data:null,
    died:async lvl=>{if(!registryUserId)return null;let r=await supabase.rpc('story_run_died',{p_level:Math.round(lvl)||null});if(r.error)r=await supabase.rpc('story_run_died');return r.data;},
    reborn:async()=>{if(!registryUserId||!navigator.onLine)return null;const r=await supabase.rpc('story_run_reborn');if(r.error){if(/not over/i.test(r.error.message||''))throw new Error(r.error.message);return null;}return r.data;}},
  startOver:life=>startOverAsNewPlayer(life),interactables,toast,pause:storyPause,resume:requestGameControl,
  fetchNodes:async keys=>{const{data,error}=await supabase.rpc('story_get',{p_keys:keys});if(error)throw error;return data||{};},
  level:()=>prog.level,xp:()=>Math.floor(prog.xp),xpNext:()=>xpToNext(),points:()=>prog.points,gainXp:n=>gainXp(n),
  loseXp:n=>{const k=Math.max(0,Math.min(Math.round(n),Math.floor(prog.xp)));prog.xp-=k;return k;},   // (a failed quest's penalty: never below the start of your level)

  setLevel:n=>{prog.level=n;prog.xp=Math.min(prog.xp,xpToNext()-1);},
  energy:()=>stats.energy,spendEnergy:n=>{stats.energy=Math.max(0,stats.energy-n);},hunger:()=>stats.hunger,
  playerPos:()=>player.position,
  onFoot:()=>!inCar&&!riding&&!swimming&&!sitting&&!busRide&&!skyCity?.rider&&!metro?.rider&&!transport?.rider&&!cityServices?.rider&&!intercityRail?.rider&&!navy?.rider&&!helipads?.flying&&!spaceCentre?.rider,
  takeBelongings:()=>{const b={gold:stats.gold,items:inventory.splice(0)};stats.gold=0;renderInventory?.();return b;},
  giveBelongings:b=>{stats.gold+=b.gold||0;inventory.push(...(b.items||[]));renderInventory?.();},
  gold:()=>stats.gold,places:()=>[...(townPlaces?.destinations||[]),...buriedPlaces.places],
  // what the Quest Director sees of the player right now
  snapshot:()=>{const p=player.position,pl=(townPlaces?.destinations||[]).reduce((b,d)=>{const dd=Math.hypot(d.x-p.x,d.z-p.z);return dd<b.d?{d:dd,name:d.name}:b;},{d:Infinity,name:''});
    return{gold:Math.floor(stats.gold),hp:Math.round(stats.hp),maxHp:Math.round(maxHp()),hunger:Math.round(stats.hunger),energy:Math.round(stats.energy),wanted:Math.round(wanted),
      timeOfDay:dayTime>.55&&dayTime<.95?'night':dayTime>=.95||dayTime<.2?'morning':dayTime<.4?'afternoon':'evening',near:pl.d<150?pl.name:'',inDungeon:!!dungeon,inVehicle:inCar,
      places:(townPlaces?.destinations||[]).map(d=>d.name).slice(0,60)};},
  director:async q=>{const r=await fetch('/api/quest-director',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(q)});return r.ok?r.json():null;}});
// The System as you see it: a glowing red orb with a face, at your shoulder, only for you (system-orb.js)
systemOrb=createSystemOrb({scene,camera,player:()=>player,stats,active:()=>soloMode&&!!system?.active(),hidden:()=>document.body.classList.contains('cinema')||inCar||!!dungeon,wanted:()=>wanted,night:()=>{const d=dayTime%1;return d>0.52||d<0.02;}});
// Talk out loud (voice.js): say "System" to open it; in a conversation, what you say goes to them
voice=createVoice({toast,onSystem:()=>{if(soloMode&&system?.active())system.show();},conversation:()=>npcConversations?.open?(t=>npcConversations.say(t)):null});
addEventListener('pointerdown',()=>voice?.resume(),{once:true});
const worldRegistry=createWorldRegistry({client:supabase,ids:worldIds,userId:()=>registryUserId});
worldWatch=createWorldWatch({idOf:o=>worldIds?.idOf(o),nearestId:(p,codes)=>worldIds?.nearest(p,codes),playerId:()=>worldIds?.playerId,scene,toast,peds:()=>peds,vehicles:()=>vehicles,driving:()=>driving,playerPosition:()=>player.position,groundY,isWater:(x,z,y)=>isSeaWater(x,z,y),blockedAt,
  buildings:()=>buildings,roadRects:()=>roadRectList,condition:b=>conditionOf(b),nameOf:e=>society?.citizenOf(e)?.name.split(' ')[0],say:(e,t)=>society?.say(e,t),
  // (the corner they're set down on becomes where they came from and the next corner where they're going, as for
  // every other walker: they used to keep the corner they were set down on as their 'node', so on reaching the next
  // corner they chose their following one from the wrong corner and cut straight across the block, into a building,
  // where they stuck again and were moved on again, over and over)
  unstick:e=>{const s=e.ped,at=nearestCorner(e.root.position,s.bounds),next=nextCorner(at,null,s.bounds);e.root.position.copy(cornerPos(at));e.root.position.y=groundY(e.root.position.x,e.root.position.z);s.prev=at;s.node=next;s.target=cornerPos(next);s.idleT=0;s.state='wander';},
  // every report is also kept in Supabase (world_bugs, through world_petition_add in supabase-setup.sql), where the Lawgiver's run reads it
  keep:async batch=>{if(!navigator.onLine)return false;const{data,error}=await supabase.rpc('world_petition_add',{p:batch.map(r=>({key:r.key,cat:r.cat,title:r.title,x:r.x,z:r.z,count:r.count,words:r.words,who:(r.who||[]).join(', '),status:r.status,ids:r.ids||[],...(r.photos?.length&&!r.photosKept?{photos:r.photos}:{})}))});return !error&&data>0;},
  playerName:()=>playerUsername,
  onNew:(r,name)=>society?.petitionFiled(r,name)});
worldExpansion=buildWorldExpansion({...regionalTransportContext,civicBuildings,fence:fenceRect,talk:(name,text)=>npcConversations.show(name,text),playerPosition:()=>player.position,makeMonster,light:addTrafficLight,tree:addTree,seat:(x,z)=>addBench(x,z,Math.PI),heal(){stats.hp=maxHp();toast('Medical treatment complete.');},food:()=>buyFood(15,20),reportIntrusion(){if(militaryAlert<=0)toast('Restricted military area: stop for arrest.');militaryAlert=45;raiseWanted(45);},civilians:()=>peds,killCivilian(e){e.alive=false;e.hp=0;e.respawn=30;e.ped.state='down';}});
townPlaces.destinations.push({name:'Highlands cave entrance',x:-400,z:756});
registerAdditionalStructures({scene,buildings,colliders,planeBlocks,civicBuildings,houses,interactables,toast});
const pauseForPanel=()=>{locked=false;mouseHeld=false;for(const key in keys)keys[key]=false;document.exitPointerLock();$('start').style.display='none';};
roadLaw=createRoadLaw({roundaboutCells:ROUNDABOUT_CELLS,money:()=>stats.gold,spend:n=>{stats.gold=Math.max(0,stats.gold-n);},toast,raiseWanted,time:()=>performance.now()/1000,isRedLight:(cx,cz,axis)=>{const j=junctionControl.junctions.get(cx*40+','+cz*40);return !!j&&junctionControl.state(j,'car',axis)==='red';},licensedHunter:()=>!!hunterGuilds?.licensed,
  witness:p=>{   // who (if anyone) sees the car at p
    for(const v of vehicles)if(v.kind==='police'&&!v.disabled&&v!==driving&&distXZ(v.group.position,p)<60)return 'police';
    for(const c of cctvSpots){const dx=p.x-c.x,dz=p.z-c.z;if(dx*dx+dz*dz<18*18&&dz*c.face>-2)return 'cctv';}
    for(const e of peds)if(e.alive&&!e.hidden&&e.root&&distXZ(e.root.position,p)<15)return 'passer-by';
    return null;}});
frontier=buildFrontierWorld({forest,scene,colliders,planeBlocks,interactables,civicBuildings,glowMats,sign:signboard,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),
 destinations:townPlaces.destinations,toast,playerPosition:()=>inCar&&driving?driving.group.position:player.position,money:()=>stats.gold,spend:n=>{stats.gold=Math.max(0,stats.gold-n);},sleep,buyFood,
 authorised:()=>(hunterGuilds?.state.licensed&&hunterGuilds.state.rank>=3),
 makeTank(x,z,ry){const v=makeVehicle('tank',0x4f5a3a);v.group.position.set(x,.2,z);v.group.rotation.y=ry;v.ai={parked:true};v.militaryHome=new THREE.Vector3(x,.2,z);v.militaryYaw=ry;v.noSteal=true;return v;},
 makeMilitaryTruck(x,z,ry){const v=makeVehicle('car',0x526847);detailVehicle(v,'military');v.group.position.set(x,.2,z);v.group.rotation.y=ry;v.ai={parked:true};return v;},
 onIntrusion(zone){if(militaryAlert<=0)toast(`${zone.name}: INTRUDER ALERT. Armoured units deployed — leave the restricted zone now.`);militaryAlert=45;}});
// The guarded border fence around the edge of the map, with snowy mountains outside.
// Leisure park, business district and the other real-life places on the outer land.
venues=buildVenues({forest,scene,colliders,civicBuildings,interactables,sitSpots,makeTex,toast,poolZones,destinations:townPlaces.destinations,makeVehicle,makePerson:makeHumanoid,openShop:(name,kind)=>snackShop.open(name,kind)});
// Westhaven is always building: crews put up new buildings round the edge of the city over in-game days.
buildingSites=buildBuildingSites({scene,workMachine:registerWorkMachine,colliders,civicBuildings,interactables,makeTex,toast,glowMats,walkIns,walkInStorey:WALKIN_STOREY,destinations:townPlaces.destinations,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),
  foreman(site){const d=buildingSites.describe(site);snackShop.open(`${site.p.name}: site foreman`,'visit',[
    {name:'How is it going?',icon:'👷',price:0,desc:d.text,onBuy:()=>{toast(`👷 "${d.text}"`);return false;}},
    {name:'Work a shift on site',icon:'🧱',price:0,desc:'Carry, dig and fix with the crew: +60 gold, +12 XP, −20 energy. One shift a minute.',onBuy:()=>{if(performance.now()<nextConstructionShift){toast('The crew is on a break. Next shift in '+Math.ceil((nextConstructionShift-performance.now())/1000)+' seconds.');return false;}if(stats.energy<20){toast('You are too tired for a shift. Get some rest first.');return false;}nextConstructionShift=performance.now()+60000;stats.gold+=60;stats.energy-=20;gainXp(12);toast(`🧱 Shift done on ${site.p.name}: +60 gold, +12 XP.`);return false;}},
    {name:'Who is building this?',icon:'🏗️',price:0,desc:`${site.crew.name}. When they finish here they move on to their next plot; everything they build stays.`,onBuy:()=>false}]);}});
const personAnim=(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt);
circus=buildCircus({scene,colliders,interactables,sitSpots,planeBlocks,makeTex,toast,stats,makePerson:makeHumanoid,animatePerson:personAnim,callout:t=>callout(t,0xffd166,false),gainXp:n=>gainXp(n),openShop:(title,items)=>snackShop.open(title,'visit',items),destinations:townPlaces.destinations});
// Westhaven Funfair round the circus: Ferris wheel, carousel, swings, drop tower, dodgems, stalls, all fenced in.
{ const priorityFrom=interactables.length; const giveItem=it=>{if(!hasBag)return toast('You have no bag to carry it in.');inventory.push({...it});if(inventoryOpen)renderInventory();};
  // fairground games from round the world, each a mini-game you play yourself (fair-games.js)
  fairGames=createFairGames({stats,toast,giveItem,gainXp:n=>gainXp(n),pause(){locked=false;mouseHeld=false;document.exitPointerLock();$('start').style.display='none';},resume:()=>requestGameControl()});
  const rideCtx={scene,colliders,interactables,makeTex,toast,stats,makePerson:makeHumanoid,animatePerson:personAnim,gainXp:n=>gainXp(n),openShop:(title,items)=>snackShop.open(title,'visit',items),destinations:townPlaces.destinations,civicBuildings,games:fairGames,giveItem,
    seat:spot=>{if(sitting)toggleSit(null);toggleSit(spot);},unseat:spot=>{if(sitting&&activeSitSpot===spot)toggleSit(null);},isSeated:spot=>sitting&&activeSitSpot===spot};
  funfair=buildFunfair(rideCtx);
  // the second half: Thunderbolt rollercoaster, pirate ship, teacups, the Games Pavilion, kiosks, Starlight Cinema
  fairExtras=buildFairExtras(rideCtx);
  // Head-to-head sports (vs the people you meet, or an online player in your room)
  sportsGames=createSports({stats,toast,gainXp:n=>gainXp(n),pause:()=>{locked=false;mouseHeld=false;document.exitPointerLock();$('start').style.display='none';},resume:()=>requestGameControl(),
    send:p=>roomChat.sendGame(p),myId:()=>roomChat.self,online:()=>!!roomChat.connected&&onlinePlayReady,players:()=>onlinePlayers?.list?.()||[]});
  const leisureCtx={...rideCtx,camBlockers,planeBlocks,sitSpots,floorMaterial,sports:sportsGames,digPond,groundMats:[ground.material],
    tree:(x,z,kind,sc=1)=>forest.add(x,groundY(x,z),z,{kind:kind||pickKind(x,z),scale:sc*0.9,owner:'GOV'}),
    plantTree:(x,z,shape,sc=1,species,owner='GOV')=>forest.add(x,groundY(x,z),z,{kind:shape,species,owner,scale:sc*0.9}),
    pose:(h,p,dt)=>animateHumanoid(h,p,false,false,true,dt),
    input:()=>locked?{forward:keys.KeyW||keys.ArrowUp?1:0,back:keys.KeyS||keys.ArrowDown?1:0,left:keys.KeyA||keys.ArrowLeft?1:0,right:keys.KeyD||keys.ArrowRight?1:0}:{forward:0,back:0,left:0,right:0}};
  // The leisure strip north of the boulevard: Ventura (fun centre, Fountain Park, karting), the Recreation Centre, and the Grand Park with its lake and zoo
  ventura=buildVentura(leisureCtx); recCentre=buildRecCentre(leisureCtx); grandPark=buildGrandPark(leisureCtx); flowerPark=buildFlowerPark(leisureCtx); homePark=buildHomePark({...leisureCtx,makeVehicle,curb:CURB});
  // Ashford Beach: rippling sea, surf, parasols, sunbathers, lifeguard, volleyball, a beach bar
  beachLife=buildBeach(leisureCtx,{sea,seaZ:SEA_Z});
  // Anthos Bay: the beach made big, with a resort, beach houses, wildlife and water sports (resort-beach.js)
  homeKitCtx=leisureCtx;
  // the Presidential Residence (presidential-residence.js): on its rock south of the Capital, the bunker beneath it
  guardedSites=buildGuardedSites({scene,K:makeKit(leisureCtx),colliders,groundY,makeTex,toast,fenceRect});
  presidentialResidence=buildPresidentialResidence({scene,K:makeKit(leisureCtx),makeTex,toast,doors:roomDoors,interactables,sitSpots,colliders,camBlockers,planeBlocks,destinations:townPlaces?.destinations,
    makeVehicle:(k,c,st)=>makeVehicle(k,c,st),teleport:(x,y,z,look)=>{if(inCar)exitVehicle(true);if(sitting)toggleSit(null);player.position.set(x,y,z);vy=0;pvel.set(0,0,0);if(look!=null)yaw=look;},
    allowed:()=>isAdmin||!!society?.playerIsPresident?.(),presidentAway:()=>!!motorcade?.away()&&!society?.playerIsPresident?.(),presidentName:()=>society?.presidentName?.(),playerIsPresident:()=>!!society?.playerIsPresident?.(),
    tag:(()=>{const bot=makeBotany({interactables,toast:t=>toast(t)},'Presidential Residence');return(cls,kind,m3,name,x,z)=>bot.fixture(cls,kind,m3,'Westhaven Builders',name,x,z,'GOV');})()});
  // the President's motorcade (motorcade.js): the limousine, its decoy, the agents' SUVs and the police escort
  motorcade=buildMotorcade({makeVehicle,makePerson:makeHumanoid,K:makeKit(leisureCtx),toast,groundY,vehicles,presidentName:()=>society?.presidentName?.(),playerIsPresident:()=>!!society?.playerIsPresident?.(),isAdmin:()=>isAdmin,
    residencePresident:()=>presidentialResidence?.president,canBoard:()=>!inCar&&!sitting&&!action&&!passengerNow(),board(){action=null;vy=0;pvel.set(0,0,0);},carry:p=>{player.position.copy(p);vy=0;pvel.set(0,0,0);},
    leave(p){player.position.copy(p);player.position.y=groundY(p.x,p.z,p.y+1);collide(player.position,.4);vy=0;}});
  resortBeach=buildResortBeach(leisureCtx,{z0:SEA_Z});poolZones.push(...resortBeach.pools);
  // Cinder Row: the slum north of Poison Land where everyone but the admin starts out (slum.js). Built before the road scan so its lanes count as roads.
  slum=createSlum({...leisureCtx,K:makeKit(leisureCtx),curb:CURB,drink:()=>{stats.energy=clamp(stats.energy+4,0,100);toast('💧 Warm water that tastes of the pipe. Better than nothing.');}});
  // the opening film's own people, sets and props (opening-acts.js): made when the film starts, gone when it ends
  openingActs=createOpeningActs({scene,camera,canvas:renderer.domElement,makeTex,kit:()=>people.kit(),loadKit:loadPeopleKit,look:()=>playerLook,clothes:()=>({outfit:P.mats.outfit.color.getHex(),pants:P.mats.pants.color.getHex(),shoes:P.mats.dark.color.getHex()}),
    home:HOME,homeY:HOME_Y,spots:homeRooms.spots,openDoor:homeRooms.openDoor,light:houseLight,cut:()=>perfBudget.jumped(),glassX:homeRooms.mirror.x,mike:MIKE,glowShield:(v,dt)=>frontier?.glowShield?.(v,dt,{sky,camera}),volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')??80)/100)),small:touchDevice||gfxQuality==='low'});
  // the opening's bully, on Cinder Row's main lane (bully.js, system.js)
  bully=createBully({makeHumanoid,makeEnemy,groundY:(x,z)=>groundY(x,z,0),scene,toast,playerPos:()=>player.position,wanted:()=>!!system?.bullyWanted?.(),beaten:()=>system?.mark('bully')});
  // the escort job outside the dome, the first event after the opening (shield-job.js)
  shieldJob=createShieldJob({scene,DOME,system:()=>system,story:()=>story,makePerson:makeHumanoid,animate:(h,moving,run,dt,pose=null)=>animateHumanoid(h,pose,moving,run,true,dt),makeMonster,removeEnemy,
    groundY:(x,z)=>groundY(x,z,0),player:()=>player.position,hp:()=>stats.hp,setHp:n=>{stats.hp=n;},gold:n=>{stats.gold+=n;},raiseWanted,days:()=>reconstructionDays,
    dawn:()=>{if(dayTime<0.08)return;reconstructionDays+=1-dayTime;dayTime=0.005;},toast,message:t=>phone?.receive({id:'job:escort',name:'Unknown number',icon:'❔'},t),setWaypoint,interactables,makeTex,
    converse:(name,heard,open)=>npcConversations.converse(name,heard,open)});
  // the day after: the hunter who worked out what you are (hunter-knows.js)
  hunterKnows=createHunterKnows({DOME,system:()=>system,story:()=>story,makePerson:makeHumanoid,makeEnemy,scene,groundY:(x,z)=>groundY(x,z,0),player:()=>player.position,gold:n=>{stats.gold+=n;},days:()=>reconstructionDays,
    toast,message:t=>phone?.receive({id:'job:escort',name:'Unknown number',icon:'❔'},t),setWaypoint,interactables,converse:(name,heard,open)=>npcConversations.converse(name,heard,open),next:()=>liveCatch});
  // the bigger job: something caught alive (live-catch.js)
  liveCatch=createLiveCatch({DOME,system:()=>system,story:()=>story,hunter:()=>system?.event('hunter'),makePerson:makeHumanoid,animate:(h,moving,run,dt)=>animateHumanoid(h,null,moving,run,true,dt),makeMonster,removeEnemy,drop:disposeObj,
    monsterModel:type=>{const e=makeMonster(type,1,new THREE.Vector3());enemies.splice(enemies.indexOf(e),1);e.label?.el.remove();return e.h;},scene,groundY:(x,z)=>groundY(x,z,0),player:()=>player.position,hp:()=>stats.hp,setHp:n=>{stats.hp=n;},gold:n=>{stats.gold+=n;},days:()=>reconstructionDays,
    night:()=>{if(dayTime>.6&&dayTime<.9)return;reconstructionDays+=(dayTime<.61?.62:1.62)-dayTime;dayTime=.62;},toast,message:t=>phone?.receive({id:'job:escort',name:'Unknown number',icon:'❔'},t),setWaypoint,interactables,makeTex,colliders,converse:(name,heard,open)=>npcConversations.converse(name,heard,open)});
  // every flat door has an owner with a routine of their own (neighbours.js)
  neighbours = createNeighbours({ doors: slum.flatDoors, scene, colliders, interactables, toast, raiseWanted, hasTool, lockTool,
    hours: () => (dayTime * 24 + 6) % 24, day: () => Math.floor(reconstructionDays) % 7,
    teleport: (p, ry) => { player.position.copy(p); player.rotation.y = ry; yaw = ry + Math.PI; vy = 0; pvel.set(0, 0, 0); },
    gold: n => { stats.gold += n; }, hurt: n => { stats.hp = Math.max(1, stats.hp - n); noteHpLoss('Shoved by a neighbour'); }, news: t => society?.news(t) });
  townPlaces.destinations.push(...slum.destinations);
  // the two cities off the ground: Skyhaven in the sky (airships from the Sky Port) and Deephaven under the bay
  // (a lift on the west shore and a glass tunnel). Both checked clear of everything before they were placed.
  { const ride={board(){action=null;vy=0;pvel.set(0,0,0);},carry(p){player.position.copy(p);vy=0;pvel.set(0,0,0);},leave(p){player.position.copy(p);vy=0;pvel.set(0,0,0);onGround=true;}};
    skyCity=buildSkyCity({...leisureCtx,K:makeKit(leisureCtx),colliders,interactables,toast,makeTex,...ride,canBoard:()=>!inCar&&!sitting&&!action&&!swimming&&!navy?.rider&&!intercityRail?.rider&&!transport?.rider&&!metro?.rider&&!helipads?.flying,hurt:(d,p)=>hurtPlayer(d,p,0,'Shot by the Gravity Core turrets (Skyhaven)')});
    deepCity=buildDeepCity({...leisureCtx,K:makeKit(leisureCtx),colliders,interactables,toast,makeTex,resume:()=>{if(!boardOpen&&!settingsOpen)requestGameControl();},move(x,y,z,face,msg){teleportPlayer(new THREE.Vector3(x,y,z),msg);setTimeout(()=>{yaw=face;},700);}});
    townPlaces.destinations.push(...skyCity.destinations,...deepCity.destinations); }
  // your flat is rented: 60 gold a week to the landlord downstairs (slum.js createRent)
  rent=createRent({day:()=>reconstructionDays,gold:{get:()=>stats.gold,add:n=>{stats.gold+=n;}},toast,interactables,at:slum.landlordAt,exempt:()=>isAdmin});
  // Seasons and holidays from the real calendar: weather, leaf colour, and the whole city decorated (seasons.js)
  seasons=createSeasons({scene,lampSpots,buildings,fair:FAIR,curb:CURB,home:{x:HOME.x,z:HOME.z,minZ:HOME.minZ,maxZ:HOME.maxZ},colliders,tint:FOLIAGE_TINT,toast,stats,
    kit:makeKit(leisureCtx),openShop:leisureCtx.openShop,addItem:(name,icon)=>{inventory.push({name,icon});renderInventory?.();},marketAt:{x:420,z:-925},
    gardenTrees:[],
    livingCorner:(()=>{const r=homeRooms.rooms.find(q=>q.name==='living');return r?{x:r.minX+0.7,z:r.maxZ-0.7}:null;})(),
    playerPos:()=>player.position,burst:(at,c)=>burst(at,70,[c,0xffffff],16,0.28,1.5,3,0)});
  WEATHER_CYCLE=seasons.weatherCycle;weatherIdx=0;weatherAhead=[];
  // St Mary's, the port and the naval base, brought up to date
  { const up={...leisureCtx,glowMats,maxHp:()=>maxHp()};
    hospitalPlus=upgradeHospital(up,{top:HOSPITAL_TOP}); HOSPITAL_POS.copy(hospitalPlus.bay);
    const hc=civicBuildings.find(b=>b.name==='St. Mary General Hospital'); if(hc)hc.minZ=-224;
    portPlus=upgradePort(up,harbour); navyPlus=upgradeNavy(up,navy); }
  // fences round the stadium, the sports courts and the lido
  venueFences=buildVenueFences(leisureCtx);
  // connector roads so every district joins the network (road-links.js)
  roadLinks = buildRoadLinks({scene,makeTex});
  // Westhaven Highways builds new roads on the real clock (road-crew.js)
  roadCrew = buildRoadCrew({ scene, workMachine: registerWorkMachine, interactables, toast, makePerson: o => makeHumanoid(o), animatePerson: (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt), resurface: roadLinks.links, groundY: (x, z) => groundY(x, z, 0) });
  // everything at the fair, the leisure strip, the beach and the upgraded venues answers E first
  for(let i=priorityFrom;i<interactables.length;i++)if(!interactables[i].door&&!interactables[i].window)interactables[i].priority=true;
  // the outdoor courts: real basketball and tennis against the regulars (or an online player)
  for(const it of interactables){
    if(it.label==='Shoot a hoop'){const o={name:'the court regulars',skill:0.6,prize:3};Object.defineProperty(it,'label',{get:()=>sportsGames.label('basketball',o),configurable:true});it.action=()=>sportsGames.menu('basketball',o);}
    else if(it.label==='Play a tennis rally'){const o={name:'Coach Ifeoma',skill:0.7,prize:4};Object.defineProperty(it,'label',{get:()=>sportsGames.label('tennis',o),configurable:true});it.action=()=>sportsGames.menu('tennis',o);}
  } }
await startupStage(70,'Preparing shops and neighbourhoods...');
const superstore=buildSupermarket({scene,colliders,camBlockers,planeBlocks,interactables,makeTex,toast,makePerson:makeHumanoid,animatePerson:personAnim,kitchen:()=>kitchen,destinations:townPlaces.destinations,onShoplift:v=>{reputation.record('theft');raiseWanted(Math.min(90,30+v*2));}});
branches=buildBranches({scene,colliders,civicBuildings,makeTex,glowMats,destinations:townPlaces.destinations});   // shops, arcades, churches, mosques... round the city
university=buildUniversity({scene,colliders,civicBuildings,makeTex,glowMats,sitSpots,makePerson:makeHumanoid,animatePerson:personAnim,destinations:townPlaces.destinations});
careers=createCareers({toast,pause:()=>pauseForPanel(),resume:()=>{if(!boardOpen&&!settingsOpen)requestGameControl();},money:()=>stats.gold,earn:n=>{stats.gold+=n;},spend:n=>{stats.gold=Math.max(0,stats.gold-n);},level:()=>prog.level,wanted:()=>wanted,
  drive:()=>!!(roadLaw?.licence?.held&&!roadLaw.licence.banned),drivingPoints:()=>roadLaw?.licence?.points||0,energy:()=>stats.energy,useEnergy:n=>{stats.energy=clamp(stats.energy-n,0,100);},gainXp:n=>gainXp(n),day:()=>reconstructionDays,startsWithSchool:()=>!isHomeless(),
  onTowShift:()=>{if(recovery?.breakdown&&vehicles.includes(recovery.breakdown.v))return toast('📟 You already have a call-out. Follow the waypoint to the broken-down car.');recovery?.spawnBreakdown();}});
{ const careerButton=document.createElement('button');careerButton.id='careerButton';careerButton.type='button';careerButton.textContent='💼 Career';careerButton.onclick=()=>careers.openCareer();document.body.append(careerButton);
  const st=document.createElement('style');st.textContent='#careerButton{position:fixed;top:100px;right:calc(max(16px,env(safe-area-inset-right)) + 96px);z-index:14;min-height:44px;background:#183349e8;color:white;border:1px solid #7896aa;border-radius:9px;padding:9px 12px;font:14px system-ui;cursor:pointer}body.racing #careerButton{display:none!important}';document.head.append(st); }
{ const money = () => stats.gold, spend = n => { stats.gold = Math.max(0, stats.gold - n); }, earn = n => { stats.gold += n; };
  const animatePerson = (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt);
  football = createFootball({ scene, venues, makePerson: o => makeHumanoid(o), animatePerson, interactables, toast, money, spend, earn, playerPos: () => player.position });
  race = createRace({ scene, venues, makeVehicle, interactables, toast, money, spend, earn, playerPos: () => player.position,
    removeVehicle: v => { const i = vehicles.indexOf(v); if (i >= 0) vehicles.splice(i, 1); v.group.removeFromParent(); },
    enterVehicle: v => { if (inCar) exitVehicle(); player.position.copy(v.group.position); enterVehicle(v); },
    isDriving: v => inCar && driving === v, exitVehicle: f => exitVehicle(f), THREE, lowPower: touchDevice,
    pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); },
    fade: fn => { $('fade').style.opacity = 1; setTimeout(() => { fn(); setTimeout(() => { $('fade').style.opacity = 0; }, 120); }, 450); },
    shake: s => { shake = Math.max(shake, s); },
    entry: new THREE.Vector3(venues.raceway.x - 40, 0, venues.raceway.z + venues.raceway.r + venues.raceway.w / 2 + 4),
    returnToRaceway: () => { if (inCar) exitVehicle(true); player.position.set(venues.raceway.x - 40, groundY(venues.raceway.x - 40, venues.raceway.z + venues.raceway.r + venues.raceway.w / 2 + 6) + 0.1, venues.raceway.z + venues.raceway.r + venues.raceway.w / 2 + 6); vy = 0; pvel.set(0, 0, 0); toast('Back at the Ashford Raceway.'); } });
  // the fence, the gate and what you came for: watch, race, or race your friends with a code (race-gate.js)
  raceGate = createRaceGate({ scene, venues, race, client: supabase, name: () => playerUsername || 'Player', fence: fenceRect, colliders, makeVehicle, interactables, seats: sitSpots, makeTex, toast, destinations: townPlaces.destinations,
    removeVehicle: v => { const i = vehicles.indexOf(v); if (i >= 0) vehicles.splice(i, 1); v.group.removeFromParent(); }, player: () => inCar && driving ? driving.group.position : player.position, groundY: (x, z) => groundY(x, z, 0),
    sit: s => toggleSit(s), stand: () => { if (sitting) toggleSit(); }, sitting: () => sitting ? activeSitSpot : null, inCar: () => inCar, leaveCar: () => exitVehicle(true), pause: () => pauseForPanel(), resume: () => { if (!boardOpen && !settingsOpen) requestGameControl(); } }); }
// Fade-out, move the player, fade-in (helicopters, the mountain climb).
function teleportPlayer(pos, msg, ms = 650) {
  $('fade').style.opacity = 1;
  setTimeout(() => { if (inCar) exitVehicle(); player.position.copy(pos); vy = 0; pvel.set(0, 0, 0); $('fade').style.opacity = 0; if (msg) toast(msg); }, ms);
}
await startupStage(85,'Preparing world boundaries and landmarks...');
border=buildBorder({scene,groundY,colliders,makePerson:makeHumanoid,animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),interactables,toast,makeTex});
// The Yabatan Church: a walled compound out on the frozen plain beyond the mountains (outside the dome)
yabatan=buildYabatanChurch({scene,colliders,interactables,sitSpots,planeBlocks,DOME,makeTex,toast,makePerson:o=>makeHumanoid(o),animatePerson:(h,moving,dt)=>animateHumanoid(h,null,moving,false,true,dt),
  makeFigure:type=>{const m=MONSTERS[type];if(!m)return null;const h=makeHumanoid({...m.look,real:false});h.rig.scale.setScalar(0.9*m.scale);return h;},makeMonster:(t,l,p)=>makeMonster(t,l,p),
  player:()=>player.position,warm:()=>{if(story?.T)story.T.warmth=100;},gainXp:n=>gainXp(n)});
// The power grid: the Aegis Prime Generator feeds every dungeon gate and the dungeon
// arena through cables in the sewers; an open manhole beside each gate shows them.
powerGrid=buildPowerGrid({scene,gates,interactables,toast,groundY,makeTex});
// Helicopter carry points: helipads on top of the tallest towers and pickup pads on the ground.
helipads=buildHelipads({scene,interactables,toast,makeTex,teleport:teleportPlayer,carry:p=>{player.position.copy(p);vy=0;pvel.set(0,0,0);},canBoard:()=>!inCar&&!sitting&&!action&&!navy?.rider&&!intercityRail?.rider&&!transport?.rider&&!metro?.rider,prepare(){action=null;vy=0;pvel.set(0,0,0);},land:p=>{player.position.copy(p);vy=0;pvel.set(0,0,0);},roofs:venues.towers.filter(t=>t.h>=27),ground:[
  {name:'Government helipad (Capital)',x:GOV_HELIPAD.x,z:GOV_HELIPAD.z,y:groundY(GOV_HELIPAD.x,GOV_HELIPAD.z,0)+0.02,owner:'government'}],
  // a flight is something you ask for (and can be refused), or you steal the helicopter
  request:p=>{
    if(p.owner==='government'){const ok=society?.gov?.P?.office||(society?.state?.fame||0)>=70;if(!ok){toast('🏛 Request denied: government helicopters are for officials. Hold office, or be someone the whole country knows and trusts.');return false;}toast('🏛 Request approved. A government pilot will fly you.');return true;}
    if(wanted>0){toast('🚁 SkyLink Charter: "We don\'t fly people the police are looking for."');return false;}
    if(stats.gold<300){toast('🚁 SkyLink Charter: a flight costs 300 gold.');return false;}
    stats.gold-=300;toast('🚁 SkyLink Charter: request accepted (300 gold). Your pilot is ready.');return true;},
  steal:p=>{if(inCar||!p.heli)return false;const pos=new THREE.Vector3();p.heli.getWorldPosition(pos);const gov=p.owner==='government';
    const v=makeHelicopter({name:gov?'Government helicopter':'SkyLink charter helicopter',color:gov?0x1a1a1a:0x2f6f8f,x:pos.x,z:pos.z,yaw:p.heli.rotation.y});v.group.position.y=pos.y;v.alt=pos.y;v.stolen=true;
    reputation.record('theft');v.reputationTheft=true;raiseWanted(gov?240:150);enterVehicle(v);society?.lives?.achieve(null,gov?'Grand theft: a government helicopter':'Grand theft: a helicopter');society?.history?.L.controversies.push(gov?'Stole a government helicopter':'Stole a charter helicopter');toast(gov?'🚨 You stole a GOVERNMENT helicopter. Every police unit in the country is looking for you.':'🚨 You stole a charter helicopter. The police have been called.');
    society?.news?.(gov?'The newcomer stole a government helicopter from the Capital helipad!':'A charter helicopter was stolen from '+p.name+'.',true);if(society?.state)society.state.fameAcc+=gov?6:3;return true;}});
drones=buildDrones({scene,dome:DOME});
lostPeak=buildHiddenPeak({scene,colliders,interactables,makePerson:makeHumanoid,toast,teleport:teleportPlayer,
  announce:t=>callout(t,0xffd166,true),shake:v=>{shake=Math.max(shake,v);},reward(){stats.gold+=500;stats.hp=maxHp();stats.energy=100;stats.hunger=100;}});
// CCTV on every building: anything enterable that doesn't have a camera yet gets one
// on its front corner.
for(const b of civicBuildings){if(b.cctv||b.minX==null||b.realWorld||Math.abs(b.x)>3000)continue;b.cctv=true;addCCTV(b.maxX-0.4,3.6,b.maxZ+0.15,1);}

hunterGuilds=createHunterGuilds({level:()=>prog.level,counters:()=>({kills:monsterQuestKills,dungeons:supportCounters.dungeons,bosses:supportCounters.bosses}),money:()=>stats.gold,spend:n=>{stats.gold=Math.max(0,stats.gold-n);},earn:n=>{stats.gold+=n;},gainXp,toast,
 playerPosition:()=>player.position,checkpoints:{patrol:frontier.patrolPoints,spires:frontier.spires,
  leisure:[{x:170,z:-806},{x:-280,z:-790},{x:430,z:-810},{x:620,z:-885},{x:330,z:-745}],
  business:[0,1,2,3,4,5].map(i=>({x:-20+i*120,z:1088})),
  grid:[{x:260,z:685},{x:8,z:8},{x:310,z:14},{x:-150,z:160}],
  border:[0,Math.PI/2,Math.PI,-Math.PI/2].map(a=>({x:DOME.x+Math.sin(a)*(DOME.r-12),z:DOME.z+Math.cos(a)*(DOME.r-12)}))},interactables,heal(){stats.hp=maxHp();stats.energy=Math.max(stats.energy,60);},changed(){saveSolo();},
 pause:pauseForPanel,resume(){if(!boardOpen&&!settingsOpen)requestGameControl();}});
hunterGuilds.addDesk(frontier.desks.hq,'hq','Hunter Association reception (licences, ranks, contracts)');
for(const id of ['aegis','lantern','thorn'])hunterGuilds.addDesk(frontier.desks[id],id,'Guild hall desk');
hunterGuilds.addDesk(new THREE.Vector3(-188,.2,-474),'board','Read the hunter contract board');
interactables.push({pos:frontier.desks.dvla,r:3,label:'Driver & Vehicle Licensing counter',action:()=>openLawPanel()});
interactables.push({pos:frontier.desks.dvla.clone().add(new THREE.Vector3(3.5,0,0)),r:2.5,label:'Licensing Office (firearms, pilot, boat, motorbike, trading)',action:()=>licences.open()});
interactables.push({pos:new THREE.Vector3(186,.15,-173),r:2.5,label:'Licensing counter (firearms licence)',action:()=>licences.open('Weapons shop licensing counter')});
metro.cutSurfaces();
forest.flush();
// Grass tufts around the player, only on grassy ground.
{ // Nothing that belongs on the street may stand inside a building: once the whole world is
  // built, any lamp post or traffic light inside a building's footprint is moved out to the
  // nearest edge of that building (onto the pavement).
  const foots = [...civicBuildings.filter(b => b.minX != null && b.minX > -4000), ...buildings.filter(b => b.w).map(b => ({ minX: b.x - b.w / 2, maxX: b.x + b.w / 2, minZ: b.z - b.d / 2, maxZ: b.z + b.d / 2 }))];
  const pushOut = p => {
    let moved = false;
    for (let pass = 0; pass < 3; pass++) for (const f of foots) {
      if (!(p.x > f.minX - 0.4 && p.x < f.maxX + 0.4 && p.z > f.minZ - 0.4 && p.z < f.maxZ + 0.4)) continue;
      const opts = [[p.x - f.minX, 'x', f.minX - 0.7], [f.maxX - p.x, 'x', f.maxX + 0.7], [p.z - f.minZ, 'z', f.minZ - 0.7], [f.maxZ - p.z, 'z', f.maxZ + 0.7]].sort((a, b) => a[0] - b[0]);
      p[opts[0][1]] = opts[0][2]; moved = true;
    }
    return moved;
  };
  lampSpots.forEach((p, i) => { if (pushOut(p)) placeLampInstance(i, p); });
  for (const t of trafficLights) { const p = { x: t.root.position.x, z: t.root.position.z }; if (pushOut(p)) { t.root.position.x = t.x = p.x; t.root.position.z = t.z = p.z; } }
}
// access roads (access-roads.js): every building joined to the road network; laid before the road scan below
const accessRoads = buildAccessRoads({ scene, blocked: (x0, x1, z0, z1) => collidersAround((x0 + x1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, z1 - z0) / 2 + 1).some(c => { if (c.baseYAt) { const b = c.baseYAt((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2); if (!(b < 1.5)) return false; } if (c.circleRadius != null) { const cx = clamp(c.circleX, x0, x1), cz = clamp(c.circleZ, z0, z1); return Math.hypot(cx - c.circleX, cz - c.circleZ) < c.circleRadius; } return c.maxX > x0 && c.minX < x1 && c.maxZ > z0 && c.minZ < z1; }) });
const roadGrid = new Map(), roadRectsByMesh = new Map(), ROAD_CELL = 20;
{ // find every road-like surface once (dark, flat, low strips) so grass never grows on them
  const tmpC = new THREE.Color(), mergedSeen = new Set(); scene.updateMatrixWorld(true);   // positions of things built this frame aren't in matrixWorld yet
  scene.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m?.color) return;
    const g = o.geometry;
    if (g.type === 'BufferGeometry' && g.attributes.position && !m.map) {   // roads merged into one mesh (frontier-world, The Reserve, the road crew...): read their flat tops
      tmpC.copy(m.color); if (tmpC.r * 0.3 + tmpC.g * 0.59 + tmpC.b * 0.11 > 0.32) return;
      const VC = m.vertexColors && g.attributes.color, fc = new THREE.Color();   // (painted per face: a lawn in the same mesh as the drive isn't road)
      if (!g.boundingBox) g.computeBoundingBox(); const wb = g.boundingBox.clone().applyMatrix4(o.matrixWorld); if (wb.max.y > 0.35 || wb.min.y < -0.4) return;
      const P = g.attributes.position, I = g.index, n = I ? I.count : P.count, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
      for (let t = 0; t < n; t += 3) {
        a.fromBufferAttribute(P, I ? I.getX(t) : t).applyMatrix4(o.matrixWorld); b.fromBufferAttribute(P, I ? I.getX(t + 1) : t + 1).applyMatrix4(o.matrixWorld); c.fromBufferAttribute(P, I ? I.getX(t + 2) : t + 2).applyMatrix4(o.matrixWorld);
        if (Math.abs(a.y - b.y) > 0.01 || Math.abs(a.y - c.y) > 0.01 || a.y < wb.max.y - 0.02) continue;   // only the flat top faces
        if (VC) { fc.fromBufferAttribute(VC, I ? I.getX(t) : t).multiply(m.color); if (fc.r * 0.3 + fc.g * 0.59 + fc.b * 0.11 > 0.32 || (fc.g > fc.r * 1.08 && fc.g > fc.b * 1.15)) continue; }
        else if (tmpC.g > tmpC.r * 1.08 && tmpC.g > tmpC.b * 1.15) return;   // green: grass, not road
        const minX = Math.min(a.x, b.x, c.x), maxX = Math.max(a.x, b.x, c.x), minZ = Math.min(a.z, b.z, c.z), maxZ = Math.max(a.z, b.z, c.z), area = Math.abs((b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z)) / 2;
        if (Math.max(maxX - minX, maxZ - minZ) < 6 || (maxX - minX) * (maxZ - minZ) > area * 2.2) continue;   // axis-aligned stretches only (a slanted one's box would cover the land beside it)
        const key0 = [minX, maxX, minZ, maxZ].map(v => Math.round(v * 10)).join(); if (mergedSeen.has(key0)) continue; mergedSeen.add(key0);   // (a face's two triangles give the same box)
        const rect = { minX: minX - 0.5, maxX: maxX + 0.5, minZ: minZ - 0.5, maxZ: maxZ + 0.5, top: a.y };
        for (let i = Math.floor(rect.minX / ROAD_CELL); i <= Math.floor(rect.maxX / ROAD_CELL); i++) for (let k = Math.floor(rect.minZ / ROAD_CELL); k <= Math.floor(rect.maxZ / ROAD_CELL); k++) { const key = i * 100003 + k; let l = roadGrid.get(key); if (!l) roadGrid.set(key, l = []); if (!l.includes(rect)) l.push(rect); }
      }
      return;
    }
    const rect = roadRectOf(o); if (rect) roadIndexAdd(rect);
  });
}
// A box or plane is a road strip if it's dark, flat, low and at least 6 m long. The strip remembers its mesh, so when the
// admin's Edit power moves, copies or deletes that mesh the road map follows (adminWorldChanged, below).
function roadRectOf(o) {
  // a box with one material per face is judged by its TOP face (index 2), the one you'd drive on: the town's pavement
  // blocks have grey kerb sides (0x9a968d, just under the road-grey limit in linear colour) and paving on top, and used to
  // be read by their kerb, so every block, lawns and houses included, counted as road (grass "on the road", routes across blocks)
  const g = o.geometry, m = Array.isArray(o.material) ? o.material[g?.type === 'BoxGeometry' && o.material.length === 6 ? 2 : 0] : o.material; if (!m?.color || !g || o.isInstancedMesh) return null;
  if (!['BoxGeometry', 'PlaneGeometry'].includes(g.type)) return null;
  const tmpC = new THREE.Color().copy(m.color), lum = tmpC.r * 0.3 + tmpC.g * 0.59 + tmpC.b * 0.11; if (lum > 0.08 && !m.map) { if (lum > 0.32) return null; }   // (up to mid-grey: the Capital's roads are 0x444b50)
  if (!m.map && tmpC.g > tmpC.r * 1.08 && tmpC.g > tmpC.b * 1.15) return null;   // green: a lawn or a field, never a road (the campus quad and the grey-green ground east of the city used to count as road, so traffic and taxis cut across them)
  if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if (bb.max.y > 0.35 || bb.min.y < -0.4 || bb.max.y - bb.min.y > 0.3) return null;
  const w = bb.max.x - bb.min.x, d = bb.max.z - bb.min.z; if (Math.max(w, d) < 6 || w * d > 200000 || (m.map && lum > 0.2)) return null;
  return { minX: bb.min.x - 0.5, maxX: bb.max.x + 0.5, minZ: bb.min.z - 0.5, maxZ: bb.max.z + 0.5, top: bb.max.y, mesh: o };
}
function roadCells(rect, fn) { for (let i = Math.floor(rect.minX / ROAD_CELL); i <= Math.floor(rect.maxX / ROAD_CELL); i++) for (let k = Math.floor(rect.minZ / ROAD_CELL); k <= Math.floor(rect.maxZ / ROAD_CELL); k++) fn(i * 100003 + k); }
function roadIndexAdd(rect) { roadCells(rect, key => { let l = roadGrid.get(key); if (!l) roadGrid.set(key, l = []); l.push(rect); }); if (rect.mesh) { let l = roadRectsByMesh.get(rect.mesh); if (!l) roadRectsByMesh.set(rect.mesh, l = []); l.push(rect); } }
function roadIndexRemove(rect) { roadCells(rect, key => { const l = roadGrid.get(key), i = l ? l.indexOf(rect) : -1; if (i >= 0) l.splice(i, 1); }); }
// the country link roads (road-links.js) rise over hills on embankments, so the scan above can't see them: add them
for (const [x0, x1, z0, z1] of [...ROAD_LINKS, [RIDGE_ROAD.minX, RIDGE_ROAD.maxX, RIDGE_ROAD.minZ, RIDGE_ROAD.maxZ]]) { const rect = { minX: x0, maxX: x1, minZ: z0, maxZ: z1 }; for (let i = Math.floor(x0 / ROAD_CELL); i <= Math.floor(x1 / ROAD_CELL); i++) for (let k = Math.floor(z0 / ROAD_CELL); k <= Math.floor(z1 / ROAD_CELL); k++) { const key = i * 100003 + k; let l = roadGrid.get(key); if (!l) roadGrid.set(key, l = []); l.push(rect); } }
// Roads wear out (heavy traffic, weather, blasts) and road crews fix them — see road-wear.js.
const roadRectList = (() => { const set = new Set(); for (const l of roadGrid.values()) for (const r of l) if ((r.maxX - r.minX) * (r.maxZ - r.minZ) < 60000) set.add(r); const out = [...set];
  for (let k = -4; k <= 4; k++) out.push({ minX: k * 40 - 4.5, maxX: k * 40 + 4.5, minZ: -165, maxZ: 165 }, { minX: -165, maxX: 165, minZ: k * 40 - 4.5, maxZ: k * 40 + 4.5 });   // the town's street grid (its asphalt, `roads` above, is 330 m across: the streets end at ±165, not ±178)
  return out; })();
// Traffic on every other road in the country (traffic-roam.js): the road network is read from the road strips above.
const OBST = [];
const roamTraffic = createRoamingTraffic({ rects: roadRectList, makeVehicle, vehicles, colors: CAR_COLORS,
  groundY: (x, z, y) => groundY(x, z, y), skipArea: (x, z) => (Math.abs(x) < 182 && Math.abs(z) < 182) || inPrecinct(x, z, 2),   // (the Capitol precinct's streets are closed: guarded-sites.js)
  count: () => ({ low: 18, medium: 32, high: 45, ultra: 60 }[gfxQuality] ?? 32) * optimiser.crowd,
  player: () => (inCar && driving ? driving.group.position : player.position),
  route: (a, b, closed) => roadRouter(new THREE.Vector3(a.x, 0, a.z), new THREE.Vector3(b.x, 0, b.z), closed),
  obstacles: () => OBST });
const diversions = createDiversions({ scene, colliders, makeTex, groundY: (x, z) => groundY(x, z, 0), traffic: roamTraffic });
// where roads are being dug up now: the Highways crew (road-crew.js), and the crews mending potholes (road-wear.js)
const worksAt = c => ({ minX: c.target.x - 7, maxX: c.target.x + 7, minZ: c.target.z - 7, maxZ: c.target.z + 7, alongX: Math.abs(Math.sin(c.along)) > 0.7, side: 1, minor: true }), busyCrews = () => (roadWear?.crews || []).filter(c => c.state === 'work' && c.target);
let worksIn = 0;
function updateRoadWorks(dt) {
  if ((worksIn -= dt) <= 0) { worksIn = 1; const big = roadCrew?.works;
    roamTraffic.setWorks([...(big ? [big] : []), ...busyCrews().map(worksAt)]);
    if (roadCrew) { const on = l => l.some(e => { const w = e.shut || e.one, k = (w.a + w.b) / 2 / e.len, px = e.from.x + (e.to.x - e.from.x) * k, pz = e.from.z + (e.to.z - e.from.z) * k; return big && px > big.minX - 2 && px < big.maxX + 2 && pz > big.minZ - 2 && pz < big.maxZ + 2; }); roadCrew.traffic = on(roamTraffic.shut) ? 'closed' : on(roamTraffic.single) ? 'one lane' : ''; } }
  diversions.update();
}
// in the town's grid there is always another street: cars turning at a junction don't take one where a crew is at work
const townWorks = (a, b) => busyCrews().some(({ target: t }) => { const x0 = Math.min(a[0], b[0]) * 40, x1 = Math.max(a[0], b[0]) * 40, z0 = Math.min(a[1], b[1]) * 40, z1 = Math.max(a[1], b[1]) * 40; return t.x > x0 - 6 && t.x < x1 + 6 && t.z > z0 - 6 && t.z < z1 + 6 && Math.abs(t.x - (x0 + x1) / 2) + Math.abs(t.z - (z0 + z1) / 2) < 22; });
// ROUTES ON THE ROADS (taxis): the shortest way along real road surface, found with A* on a 5 m grid over the map
// (a cell is road if isRoadAt says so: the town's streets, every road strip, the hill roads and the country links), so
// it works for every road in the country however they join. The path is then straightened (long straight runs, kept
// on the road) and moved into the right-hand lane where the road is wide enough. It finishes at the kerb nearest where
// you're going. Null if there's no road way at all (the caller falls back to driving straight).
const roadRouter = (() => {
  const C = 5, LANE = 2.2;
  // THE HARBOUR BRIDGE has two levels. Its road is the deck: what's under it isn't a wall in the way (walled), you get on
  // and off at its two ends only, not through the railings (offDeck), and the Capital's z 680 street passes beneath it (under)
  const HB = harbourBridge, deckY = (x, z) => HB && Math.abs(x - HB.centerX) <= 10 && z >= HB.startZ && z <= HB.endZ ? HB.heightAt(z) : null;
  const walled = (x, z, r) => blockedAt(x, z, r, deckY(x, z));
  const onDeck = (x, z) => deckY(x, z) != null && Math.abs(x - HB.centerX) < 10;
  const offDeck = (ax, az, bx, bz) => (onDeck(ax, az) || onDeck(bx, bz)) && (Math.abs(ax - HB.centerX) < 10) !== (Math.abs(bx - HB.centerX) < 10);
  const under = (x, z) => deckY(x, z) > 3.65 && !!regionalEnvironment?.isRoad?.(x, z);   // (3.65 m: high enough to pass beneath, as in bridge.js)
  const roadPt = (x, z) => isRoadAt(x, z) || isRoadAt(x + 1.5, z) || isRoadAt(x - 1.5, z) || isRoadAt(x, z + 1.5) || isRoadAt(x, z - 1.5);
  function snap(p) {   // the nearest road cell, searching outwards up to 150 m
    const ci = Math.round(p.x / C), ck = Math.round(p.z / C), below = under(p.x, p.z) && p.y < deckY(p.x, p.z) - 2;   // (in the street under the bridge, not up on it)
    for (let r = 0; r <= 30; r++) { let best = null, bd = 1e9;
      for (let i = -r; i <= r; i++) for (let k = -r; k <= r; k++) { if (Math.max(Math.abs(i), Math.abs(k)) !== r) continue; const x = (ci + i) * C, z = (ck + k) * C; if (below && onDeck(x, z)) continue; if (roadPt(x, z)) { const d = Math.hypot(x - p.x, z - p.z); if (d < bd) { bd = d; best = [ci + i, ck + k]; } } }
      if (best) return best; }
    return null;
  }
  // a straight line that stays on the road the whole way (checked every 2 m, strictly: no cutting across a corner)
  // the lane is only used if a vehicle in it would clear the walls and fences either side (a narrow road between walls: the middle)
  const laneOpen = (a, b) => { const L = a.distanceTo(b); for (let t = 0; t <= L; t += 3) if (walled(a.x + (b.x - a.x) * t / L, a.z + (b.z - a.z) * t / L, 1.6)) return false; return true; };
  const wallBetween = (ax, az, bx, bz) => { for (let t = 0.5; t < 1; t += 0.2) if (walled(ax + (bx - ax) * t, az + (bz - az) * t, 0.25)) return true; return walled(ax + (bx - ax) * 0.25, az + (bz - az) * 0.25, 0.25); };
  const clear = (a, b) => { const L = a.distanceTo(b); if (L < 0.01) return true; for (let t = 0; t <= L; t += 2) if (!isRoadAt(a.x + (b.x - a.x) * t / L, a.z + (b.z - a.z) * t / L)) return false; return isRoadAt(b.x, b.z); };
  // it looks within 350 m around the trip first; only if there's no way there, as far as 850 m, for a long way round
  // (from Riverside to the Capital you go back through the town to the harbour bridge, 600 m to the north)
  const noWay = new Map();
  // closed for road works (traffic-roam.js): it takes the diversion, unless the closed road is the only way there
  let shut = [];
  const shutAt = (x, z) => shut.some(r => x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ);
  function route(start, target, closed = null) {
    if (closed) { shut = closed; const r = wayTo(start, target); return r && !r.unreached ? r : null; }   // (only a way that keeps off these)
    shut = typeof roamTraffic === 'undefined' || !roamTraffic.shut.length ? [] : roamTraffic.closedRects();
    if (shut.length) { const r = wayTo(start, target); if (r && !r.unreached) return r; shut = []; }
    return wayTo(start, target);
  }
  function wayTo(start, target) {
    const near = search(start, target, 70); if (near && !near.unreached) return near;
    // (no way there either: a chasing police car asks again every few seconds, so for half a minute don't look that far again)
    const key = [start.x, start.z, target.x, target.z].map(v => Math.round(v / 100)).join() + (shut.length ? '!' : ''), now = performance.now();
    if (now < noWay.get(key)) return near;
    const far = search(start, target, 170); if (far && !far.unreached) return far;
    if (noWay.size > 200) noWay.clear(); noWay.set(key, now + 30000); return near;
  }
  function search(start, target, M) {
    try {
      const a = snap(start), b = snap(target); if (!a || !b) return null;
      const i0 = Math.min(a[0], b[0]) - M, k0 = Math.min(a[1], b[1]) - M, W = Math.max(a[0], b[0]) + M - i0 + 1, H = Math.max(a[1], b[1]) + M - k0 + 1;
      if (W * H > 1.2e6) return null;
      const N = W * H, g = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), st = new Uint8Array(N);   // st: 0 unknown, 1 road, 2 not road, 3 done
      const id = (i, k) => (k - k0) * W + (i - i0), edge = new Uint8Array(N), nearWall = new Uint8Array(N), road = n => { if (!st[n]) { const x = (n % W + i0) * C, z = (Math.floor(n / W) + k0) * C; if (shut.length && shutAt(x, z)) st[n] = 2; else if (isRoadAt(x, z)) st[n] = 1; else if (roadPt(x, z)) { st[n] = 1; edge[n] = 1; } else st[n] = 2; if (st[n] === 1 && walled(x, z, 1.6)) edge[n] = 1; if (st[n] === 1 && walled(x, z, 2.6)) nearWall[n] = 1; } return st[n] !== 2; };   // (edge: only just on the road; avoided where there's a better way)
      const s0 = id(a[0], a[1]), goal = id(b[0], b[1]), bi = b[0], bk = b[1];
      const hq = [], f = new Float32Array(N), push = n => { hq.push(n); let c = hq.length - 1; while (c) { const p = (c - 1) >> 1; if (f[hq[p]] <= f[n]) break; hq[c] = hq[p]; c = p; } hq[c] = n; },
        pop = () => { const top = hq[0], last = hq.pop(); if (hq.length) { let c = 0; for (;;) { let m = c * 2 + 1; if (m >= hq.length) break; if (m + 1 < hq.length && f[hq[m + 1]] < f[hq[m]]) m++; if (f[hq[m]] >= f[last]) break; hq[c] = hq[m]; c = m; } hq[c] = last; } return top; };
      const hf = (i, k) => { const dx = Math.abs(i - bi), dz = Math.abs(k - bk); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); };
      g[s0] = 0; f[s0] = hf(a[0], a[1]); push(s0); st[s0] = 1;
      let found = false, guard = 0, closest = s0, ch = Infinity;   // (if there's no road all the way: get as near as the roads go)
      while (hq.length && guard++ < 400000) {
        const n = pop(); if (st[n] === 3) continue; if (n === goal) { found = true; break; } st[n] = 3;
        const ci = n % W + i0, ck = Math.floor(n / W) + k0; { const hh = hf(ci, ck); if (hh < ch) { ch = hh; closest = n; } }
        for (let di = -1; di <= 1; di++) for (let dk = -1; dk <= 1; dk++) { if (!di && !dk) continue; const ni = ci + di, nk = ck + dk; if (ni < i0 || nk < k0 || ni >= i0 + W || nk >= k0 + H) continue;
          const m = id(ni, nk); if (st[m] === 3 || !road(m)) continue; if (di && dk && (!road(id(ci + di, ck)) || !road(id(ci, ck + dk)))) continue;   // (no cutting corners off the road)
          if (offDeck(ci * C, ck * C, ni * C, nk * C)) {   // (under the bridge: straight across to the other side)
            const oi = ci + 4 * di, o = id(oi, nk); if (dk || onDeck(ci * C, ck * C) || !under(ni * C, nk * C) || oi < i0 || oi >= i0 + W || st[o] === 3 || !road(o)) continue;
            const ng = g[n] + 4; if (ng < g[o]) { g[o] = ng; from[o] = n; f[o] = ng + hf(oi, nk); push(o); } continue; }
          if ((nearWall[n] || nearWall[m]) && wallBetween(ci * C, ck * C, ni * C, nk * C)) continue;   // (a wall or a fence between the two: not that way)
          const ng = g[n] + (di && dk ? 1.414 : 1) * (edge[m] ? 4 : 1); if (ng < g[m]) { g[m] = ng; from[m] = n; f[m] = ng + hf(ni, nk); push(m); } }
      }
      if (!found && closest === s0) return null;
      const end = found ? goal : closest;
      const cells = []; for (let n = end; n >= 0; n = from[n]) { cells.push(new THREE.Vector3((n % W + i0) * C, 0, (Math.floor(n / W) + k0) * C)); if (n === s0) break; }
      cells.reverse();
      // straighten: from each corner, go as far as a straight line stays on the road
      const pts = [cells[0]];
      for (let s = 0; s < cells.length - 1;) { let e = s + 1; for (let t = Math.min(cells.length - 1, s + 120); t > s + 1; t--) if (clear(cells[s], cells[t]) && laneOpen(cells[s], cells[t])) { e = t; break; } pts.push(cells[e]); s = e; }
      // the right-hand lane, where the road's wide enough for it
      const out = [];
      for (let q = 0; q < pts.length - 1; q++) { const A = pts[q], B = pts[q + 1], L = A.distanceTo(B); if (L < 0.5) continue; const dx = (B.x - A.x) / L, dz = (B.z - A.z) / L, rx = dz * LANE, rz = -dx * LANE;
        const A2 = new THREE.Vector3(A.x + rx, 0, A.z + rz), B2 = new THREE.Vector3(B.x + rx, 0, B.z + rz), mid = A2.clone().lerp(B2, 0.5);
        void mid; if (L > 12 && clear(A2, B2) && laneOpen(A2, B2)) out.push(A2, B2); else out.push(A.clone(), B.clone()); }
      if (!out.length) out.push(cells[cells.length - 1].clone());
      // no road goes all the way: it ends as near as the roads go. The last bit is left to the caller (out.unreached,
      // out.gap): it used to be a straight line to the target, through whatever buildings were in the way
      if (!found) { out.unreached = true; out.gap = distXZ(out[out.length - 1], target); }
      return out;   // (the last point is the road nearest where you're going)
    } catch { return null; }
  }
  return route;
})();
console.log('[traffic]', roamTraffic.nodes.length, 'junctions,', roamTraffic.edges.length / 2, 'stretches of road');
function isRoadAt(x, z) {
  if (inPrecinct(x, z)) return false;   // the Capitol precinct: its streets are closed to traffic (guarded-sites.js)
  if (regionalEnvironment?.isRoad?.(x, z)) return true;   // Riverside's and the Capital's street grids
  if (Math.abs(x - BRIDGE_X) < BRIDGE_HALF_W - 1 && z > BRIDGE_Z0 - 4 && z < BRIDGE_Z1 + 4) return true;   // the lift bridge to Riverside (its deck)
  if (harbourBridge && Math.abs(x - harbourBridge.centerX) < 7 && z >= harbourBridge.startZ - 14 && z <= harbourBridge.endZ + 6) return true;   // the harbour bridge to the Capital (and its ramps)
  if (onHillRoad(x, z) && x > 900) return true;   // the road over Sunset Ridge, flat parts and all
  if (groundY(x, z, 0) > 0.12) {   // pavements, kerbs, floors; but the roads over the hills are roads however high they are
    if (onHillRoad(x, z)) return true;
    // a road laid on raised ground (the Capital's streets sit 0.28 m up): its own surface is the ground here
    { const gy = groundY(x, z, 0); for (const r of roadGrid.get(Math.floor(x / ROAD_CELL) * 100003 + Math.floor(z / ROAD_CELL)) || []) if (r.top != null && r.top > gy - 0.05 && r.top < gy + 0.15 && x > r.minX + 0.5 && x < r.maxX - 0.5 && z > r.minZ + 0.5 && z < r.maxZ - 0.5) return true; }
    if (linkGroundAt(x, z) == null) return false;
    return ROAD_LINKS.some(([x0, x1, z0, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
  }
  if (Math.abs(x) < 180 && Math.abs(z) < 180) { const mx = ((x % 40) + 40) % 40, mz = ((z % 40) + 40) % 40; if (mx < 4.5 || mx > 35.5 || mz < 4.5 || mz > 35.5) return true; }
  for (const r of roadGrid.get(Math.floor(x / ROAD_CELL) * 100003 + Math.floor(z / ROAD_CELL)) || []) if (x > r.minX + 0.5 && x < r.maxX - 0.5 && z > r.minZ + 0.5 && z < r.maxZ - 0.5) return true;
  return false;
}
harbourBridge?.addPiers((x, z) => isRoadAt(x, z) || isRoadAt(x - 0.7, z) || isRoadAt(x + 0.7, z));   // the harbour bridge's piers, clear of the roads under it
// the wilds (wilds.js): built once the road grid exists, so its trees keep off the roads
{ // (only the colliders in the forests' band are checked: blockedAt's lookup is slow for thousands of calls)
  const band=colliders.filter(c=>c.maxX>-290&&c.minX<580&&c.maxZ>1225&&c.minZ<1510);
  const near=(x,z,r)=>band.some(c=>{if(c.circleRadius!=null)return Math.hypot(x-c.circleX,z-c.circleZ)<c.circleRadius+r;const cx=clamp(x,c.minX,c.maxX),cz=clamp(z,c.minZ,c.maxZ);return (x-cx)**2+(z-cz)**2<r*r;});
  wilds=buildWilds({scene,groundY,interactables,toast,makeTex,colliders,blocked:(x,z,r)=>near(x,z,r)||isRoadAt(x,z)||isSeaWater(x,z,0),plant:(x,y,z,kind,s)=>forest.add(x,y,z,{kind,scale:s,owner:'GOV'})}); }
townPlaces.destinations.push(...wilds.destinations);
forest.flush();
// AIRPORTS for the Capital and Northhaven (airports.js), built after the road scan so their runways aren't taken for roads.
// The scheduled flight calls at them too, and their ground is kept clear of grass and trees.
const airports = buildAirports({ scene, colliders, planeBlocks, interactables, destinations: townPlaces.destinations, makeTex, toast, makeAircraft: a => makeAircraft(a), flightInfo: A => transport?.flightInfo?.(A.name) });
transport?.addCalls?.(airports.airports.map(x => x.plan));
// the woodland (woodland.js): forest on the land that is still bare, and the woodcutters who clear it for new buildings
{ const parked = vehicles.map(v => v.group.position);
  woodland = createWoodland({ scene, interactables, makeTex, toast, destinations: townPlaces.destinations, plots: plotStarts(), makePerson: makeHumanoid, animatePerson: (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt), view: () => scene.fog?.far ?? 500,
    free: (x, z) => !airports.airports.some(({ land: l }) => x > l.minX && x < l.maxX && z > l.minZ && z < l.maxZ) && !blockedAt(x, z, 4) && ![[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7]].some(([a, b]) => isRoadAt(x + a, z + b)) && !parked.some(p => Math.abs(p.x - x) < 5 && Math.abs(p.z - z) < 5) }); }
intercityRail?.clearRoads?.((x,z)=>isRoadAt(x,z),(x,z)=>isSeaWater(x,z,0));   // no viaduct legs standing in a road
roadWear = createRoadWear({ scene, makeTex, groundY, toast, interactables, isRoad: isRoadAt, roadRects: () => roadRectList, makePerson: makeHumanoid, animatePerson: (h, moving, dt) => animateHumanoid(h, null, moving, false, true, dt),
  bump(v, sev, speed) { v.health = Math.max(5, (v.health ?? 100) - sev * Math.min(4, speed / 8)); applyVehicleCondition(v); v.speed *= 0.85; shake = Math.max(shake, 0.1 * sev); },
  crewMenu(crew) { snackShop.open('Road crew', 'visit', [
    { name: 'How are the roads?', icon: '🚧', price: 0, desc: `${roadWear.potholes} potholes across the city right now. Buses, lorries, tanks, frost and rain wear the roads down; we fix the worst first.`, onBuy: () => { toast(`🚧 "${roadWear.potholes} potholes out there. We'll get to them."`); return false; } },
    { name: 'Help resurface this road', icon: '🛠️', price: 0, desc: 'Grab a shovel: +40 gold, +8 XP, −15 energy, and this job finishes quickly.', onBuy: () => { if (stats.energy < 15) { toast('You are too tired to help right now.'); return false; } if (!roadWear.help(crew)) { toast('They are packing up.'); return false; } stats.gold += 40; stats.energy -= 15; gainXp(8); toast('🛠️ You help lay fresh tarmac: +40 gold, +8 XP.'); snackShop.close(); return false; } }]); } });
roadWear.neglect?.(slum?.neglected||[]);   // Cinder Row's lanes stay broken: the council never comes
// Westhaven Recovery: flatbed tow trucks that winch wrecks on and carry them away (see recovery.js).
recovery = createRecovery({ scene, vehicles, makeVehicle, toast, groundY, makeTex, colliders, raiseWanted, roadRoute: (a, b) => roadRouter(a, b), followRoute, openLine, nearPlayer: p => playerNear(p, 150), blocked: (x, z, r) => blockedAt(x, z, r), isRoad: isRoadAt, roadRects: () => roadRectList, waypoint: d => setWaypoint(d), destinations: townPlaces.destinations,
  onUnloaded(truck, w, scrap) { if (truck.taskDriven) return; if (!scrap) return toast('The wreck is off the truck.');   // (the company's own trucks drop wrecks off without anyone paying you)
    const call = recovery.breakdown?.v === w; if (call) recovery.clearBreakdown();
    if (careers?.job?.tow && !truck.stolenFlag) { const fee = call ? 60 : 35; careers.finishTow(fee); }
    else { const cash = 55 + Math.floor(Math.random() * 45); stats.gold += cash; toast(`💷 The yard pays ${cash} gold cash for the wreck. No questions asked... mostly.`); } } });
// Staff kiosks at every workplace: ask about jobs there, or start your shift if you work there.
{ const kioskTex = makeTex(256, 128, g => { g.fillStyle = '#1f4e8c'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('STAFF &', 128, 52); g.fillText('CAREERS 💼', 128, 96); });
  const fixed = { 'Westhaven Superstore': [31, -212], 'Cirque Aurora': [228, -738], 'Westhaven Recovery': [DEPOT.x + 8, DEPOT.z + DEPOT.d / 2 + 3], 'Ashford Construction': [477, -50], 'Ashford Police HQ': [418, -48], 'University of Westhaven': [CAMPUS.x + 5, -233] };
  const where = name => { if (fixed[name]) return fixed[name]; const b = branches.find(name); if (b) return b.front.map((v, i) => v + (i === 0 ? 0 : 0)); const c = civicBuildings.find(c => c.name === name); return c ? [c.x + Math.min(6, (c.maxX - c.minX) / 2 - 1), c.maxZ + 2.6] : null; };
  for (const place of [...new Set(JOBS.map(j => j.place))]) { const p = where(place); if (!p) continue; const [x, z] = place in fixed || !branches.find(place) ? p : (() => { const b = branches.find(place), dx = p[0] - b.x, dz = p[1] - b.z, L = Math.hypot(dx, dz) || 1; return [p[0] + dz / L * 6, p[1] - dx / L * 6]; })();
    box(0.12, 2.2, 0.12, x, 1.1, z, 0x333333, false); const panel = mesh(new THREE.BoxGeometry(1.1, 0.6, 0.06), new THREE.MeshStandardMaterial({ map: kioskTex, emissive: 0xffffff, emissiveMap: kioskTex, emissiveIntensity: 0.25 })); panel.position.set(x, 2.1, z);
    interactables.push({ pos: new THREE.Vector3(x, 0, z), r: 1.9, get label() { return careers.kioskLabel(place); }, action: () => careers.work(place) }); } }

// floors that aren't roads or buildings but still shouldn't sprout grass
const noGrass = [...airports.airports.map(x => x.land), ...intercityRail.paving, ...FAIR_NO_GRASS, ...PARK_NO_GRASS, ...FLOWER_NO_GRASS, { minX: VENTURA.x0, maxX: VENTURA.x1, minZ: VENTURA.z0, maxZ: VENTURA.z1 }, { minX: REC.x0, maxX: REC.x1, minZ: REC.z0, maxZ: REC.z1 }, { minX: FOUNTAIN.plaza[0], maxX: FOUNTAIN.plaza[1], minZ: FOUNTAIN.plaza[2], maxZ: FOUNTAIN.plaza[3] }, { minX: KARTS.box[0], maxX: KARTS.box[1], minZ: KARTS.box[2], maxZ: KARTS.box[3] }, { cx: 242, cz: -704, r: 21 }, { minX: 194, maxX: 210, minZ: -682, maxZ: -664 }, { minX: 313, maxX: 331, minZ: -661, maxZ: -649 }, { cx: 330, cz: -690, r: 8 }, { cx: 378, cz: -655, r: 3.6 }, { minX: 36, maxX: 72, minZ: -242, maxZ: -198 }, { minX: 620, maxX: 660, minZ: -127, maxZ: -97 }, { minX: 924.5, maxX: 936, minZ: 578, maxZ: 1022 }];
// Building footprints, indexed in 20 m cells: no grass ever grows inside a building, whatever its floor is made of.
const footprintIndex = { key: '', cells: new Map() };
function insideFootprint(x, z) {
  const key = buildings.length + '|' + houses.length + '|' + civicBuildings.length;
  if (key !== footprintIndex.key) {
    footprintIndex.key = key; footprintIndex.cells.clear();
    const addRect = (minX, maxX, minZ, maxZ) => { if (!(maxX > minX && maxZ > minZ) || maxX - minX > 400 || maxZ - minZ > 400) return; const r = { minX, maxX, minZ, maxZ };
      for (let i = Math.floor(minX / 20); i <= Math.floor(maxX / 20); i++) for (let j = Math.floor(minZ / 20); j <= Math.floor(maxZ / 20); j++) { const k = i * 100003 + j; if (!footprintIndex.cells.has(k)) footprintIndex.cells.set(k, []); footprintIndex.cells.get(k).push(r); } };
    for (const b of buildings) if (b.w && b.d) addRect(b.x - b.w / 2, b.x + b.w / 2, b.z - b.d / 2, b.z + b.d / 2);
    for (const h of houses) addRect(h.minX, h.maxX, h.minZ, h.maxZ);
    for (const c of civicBuildings) if (c.minX != null) addRect(c.minX, c.maxX, c.minZ, c.maxZ);
  }
  for (const r of footprintIndex.cells.get(Math.floor(x / 20) * 100003 + Math.floor(z / 20)) || []) if (x > r.minX - 0.3 && x < r.maxX + 0.3 && z > r.minZ - 0.3 && z < r.maxZ + 0.3) return true;
  return false;
}
function grassSpot(x, z) {
  if (Math.hypot(x - DOME.x, z - DOME.z) > PLAY_R - 4) return null;
  for (const n of noGrass) if (n.r ? Math.hypot(x - n.cx, z - n.cz) < n.r : x > n.minX && x < n.maxX && z > n.minZ && z < n.maxZ) return null;
  if (insideFootprint(x, z)) return null;
  if (adminEstate?.paved?.(x, z)) return null;   // your mansion's floors, drive and forecourt
  if (hills?.noGrass?.(x, z)) return null;   // Highcliff Hills: its roads, drives and mansions
  // never on any floor: walk-in buildings, terminals, interiors
  if (walkIns.floorAt(x, z, 0.5) != null || townPlaces?.floorAt(x, z) != null) return null;
  const blocked = () => { for (const c of collidersNear(x, z)) { if (c.circleRadius != null ? Math.hypot(x - c.circleX, z - c.circleZ) < c.circleRadius + 0.6 : x > c.minX - 0.6 && x < c.maxX + 0.6 && z > c.minZ - 0.6 && z < c.maxZ + 0.6) return true; } return false; };
  for (const l of lawnRects) if (x > l.minX && x < l.maxX && z > l.minZ && z < l.maxZ) { const g = groundY(x, z, 0); return Math.abs(g - (CURB + 0.01)) < 0.06 && !blocked() ? CURB + 0.01 : null; }   // a lawn (not where a path, pond or house sits on it)
  const terrain = hills?.groundAt(x, z) ?? ridge?.groundAt(x, z);
  const y = terrain ?? groundY(x, z, 0);
  if (terrain == null && (y > 0.1 || y < -0.2)) return null;                       // pavements, raised floors, water
  if (Math.abs(x) < 185 && Math.abs(z) < 185) { const mx = ((x % 40) + 40) % 40, mz = ((z % 40) + 40) % 40; if (mx < 7 || mx > 33 || mz < 7 || mz > 33) return null; }   // town street grid
  for (const r of roadGrid.get(Math.floor(x / ROAD_CELL) * 100003 + Math.floor(z / ROAD_CELL)) || []) if (x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ) return null;
  if (blocked()) return null;
  if (woodland?.hits(x, z, 0.15)) return null;   // not up through a tree's trunk (the woodland's trees are not colliders, so blocked() misses them)
  return y;
}
// Real grass: clumps of blades on open grassland, parks and home lawns around you. Never on roads, pavements,
// paths, water, floors or inside anything (grassSpot decides). How thick it grows depends on the graphics quality.
const grass = createGrass({ scene, count: touchDevice ? 6000 : 20000, radius: touchDevice ? 22 : 30, spot: grassSpot });
const GRASS_TUFTS = true;
const GRASS_DENSITY = { low: 3000, medium: 10000, high: 15000, ultra: 20000 };
if (!GRASS_TUFTS) { grass.mesh.visible = false; grass.setCount(0); }
const visualAssetsReady=upgradeWorldMaterials({scene,grass:grassTex,lawn:lawnTex,ground:groundTex,paving:paveTex,wood:woodTex,roof:roofTex,roadMaterial:roads.material,facades:facades.map(f=>f.color),anisotropy:Math.min(maxAniso,8),detailed:gfxQuality!=='low'});
worldMap=createWorldMap({buildings:()=>buildings,landmarks:()=>[...civicBuildings.filter(b=>/school|hospital|museum|police|bank/i.test(b.name||'')).map(b=>({x:b.x,z:b.z,w:b.maxX-b.minX,d:b.maxZ-b.minZ,h:b.type==='school'?7:9,color:b.type==='school'?0xd8b880:0xb4bdc8})),...townPlaces.rooms.map(r=>({x:r.x,z:r.z,w:r.w,d:r.d,h:6})),...(capitalServiceBuildings?.services||[]).map(([name,x,z,color])=>({x,z,w:22,d:18,h:6,color})),...cityServices.dealers.map(d=>({x:d.x,z:d.z,w:22,d:20,h:5,color:0x789bb1}))],destinations:()=>[...townPlaces.destinations,...(isAdmin?wilds?.hidden||[]:[]),...civicBuildings.filter(b=>/school|hospital|museum|police|bank/i.test(b.name||'')).map(b=>({name:b.name,x:b.x,z:b.z})),...(capitalServiceBuildings?.services||[]).map(([name,x,z])=>({name,x,z})),...regionalEnvironment.islands.map(i=>({name:i.name,x:i.x,z:i.z-i.r+3})),...cityServices.dealers.map((d,i)=>({name:d.city+' car dealership '+(i%3+1),x:d.x,z:d.z-12})),...cityServices.offices.map(d=>({name:d.city+' tourist office',x:d.x,z:d.z-12})),...metro.stations.map(s=>({name:s.name+' subway station',x:s.x,z:s.z}))],islands:()=>[...regionalEnvironment.islands],position:()=>inCivicInterior?civicReturnPos:metro.underground?metro.stations.reduce((a,b)=>Math.abs(player.position.x-a.tx)<Math.abs(player.position.x-b.tx)?a:b):spaceCentre.inSpace?{x:420,z:684}:player.position,layers:()=>{const cops=vehicles.filter(v=>v.kind==='police'&&!v.disabled),me=inCar&&driving?driving.group.position:player.position,P=o=>({x:o.x,z:o.z});   // map filters: green safe, blue police, red pursuit, and the rest
 return [{key:'safe',label:'Safe places',color:0x2ecc71,points:[{x:HOME.x,z:(HOME.minZ+HOME.maxZ)/2,r:14},...civicBuildings.filter(b=>b.type==='hospital').map(b=>({x:b.x,z:b.z,r:Math.max(b.maxX-b.minX,b.maxZ-b.minZ)/2+8}))]},
  {key:'police',label:'Police cars',color:0x2e86de,points:cops.map(v=>P(v.group.position))},
  {key:'pursuit',label:'Police after you',color:0xe74c3c,points:wanted>0?[{x:me.x,z:me.z,ring:true},...cops.filter(v=>v.ai?.alerted||v.ai?.dispatch).map(v=>P(v.group.position))]:[]},
  {key:'gates',label:'Dungeon gates',color:0x9b59b6,points:gates.filter(g=>g.pos&&!g.cleared).map(g=>P(g.pos))},
  {key:'shops',label:'Shops',color:0xe67e22,on:false,points:civicBuildings.filter(b=>b.type==='shop'&&b.alive!==false).map(b=>P(b))},
  {key:'car',label:'Your car',color:0xf1c40f,points:[P(myCar.group.position)]}];},
 waypoint:d=>setWaypoint(d),pause(){locked=false;mouseHeld=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl});
worldAdvertising=buildWorldAdvertising({scene,groundY,insideCollider,playerPosition:()=>player.position});worldAdvertising.update(0);adBalloon.visible=false;
const mapButton=document.createElement('button');mapButton.id='worldMapButton';mapButton.textContent='Map (M)';mapButton.type='button';mapButton.onclick=()=>openMap();document.body.append(mapButton);
for(const it of interactables)if(it.label==='Open town travel board')it.action=()=>worldMap.show();
movieTv=createMovieTv({interactables,position:()=>player.position,volume:()=>Math.max(0,Math.min(1,Number(localStorage.getItem('masterVolume')??80)/100)),pause(){locked=false;mouseHeld=false;document.exitPointerLock();$('start').style.display='none';},resume:requestGameControl});movieTv.register(civicTvScreen,new THREE.Vector3(CIVIC_OFFSET.x,.3,CIVIC_OFFSET.z-7));
if(basements)movieTv.register(basements.cinemaTv.screen,basements.cinemaTv.at,()=>basements.cinemaTv.canSee(player.position));   // the basement cinema
if(interiors.layouts.cinema_screen)movieTv.register(interiors.layouts.cinema_screen,new THREE.Vector3(-7000,.3,-1.5),()=>interiors.active===interiors.layouts.cinema);   // Starlight Cinema's big screen
let homeCharger=null;   // (it has an ID: world-ids.js)
// A CHARGER at home: a wall socket by the sofa. Plug your phone in and it charges while you stay close (walk off and
// it comes with you, unplugged).
{ const at=homeRooms.coffee,lr=homeRooms.rooms.find(q=>q.name==='living'),sx=lr?lr.minX+0.6:at.x-1.2,sz=lr?Math.max(lr.minZ+0.6,Math.min(lr.maxZ-0.6,at.z)):at.z,sy=at.y-0.1;   // (on the living-room wall, level with the coffee table)
  const plate=new THREE.Mesh(new THREE.BoxGeometry(.12,.08,.02),new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:.6}));plate.position.set(sx,sy,sz);scene.add(plate);homeCharger=plate;
  interactables.push({pos:new THREE.Vector3(sx,sy,sz),r:2,get label(){return phone?.charging?'Unplug your phone':'Plug your phone in to charge ('+Math.round(phone?.battery??100)+'%)';},action:()=>phone?.plugIn(new THREE.Vector3(sx,sy,sz))}); }
// YOUR LAPTOP: the Cryptic Book is a real laptop. Once you've bought it (phone > Cryptic Store) it sits open on the
// coffee table at home, facing the sofa, and that's where you use it.
{ const at=homeRooms.coffee,g=new THREE.Group();g.position.set(at.x,at.y,at.z);g.rotation.y=-Math.PI/2;g.visible=false;scene.add(g);   // (screen towards the sofa)
  const alu=new THREE.MeshStandardMaterial({color:0xb9bec6,metalness:.7,roughness:.35});
  const base=new THREE.Mesh(new THREE.BoxGeometry(.34,.018,.24),alu);base.position.set(0,.009,.04);g.add(base);
  const keys=new THREE.Mesh(new THREE.PlaneGeometry(.3,.12),new THREE.MeshStandardMaterial({color:0x2a2d33,roughness:.8}));keys.rotation.x=-Math.PI/2;keys.position.set(0,.0185,.02);g.add(keys);
  const lid=new THREE.Group();lid.position.set(0,.018,-.08);lid.rotation.x=-.28;g.add(lid);
  const back=new THREE.Mesh(new THREE.BoxGeometry(.34,.22,.01),alu);back.position.y=.11;lid.add(back);
  const screenTex=makeTex(256,160,q=>{const gr=q.createLinearGradient(0,0,256,160);gr.addColorStop(0,'#16324f');gr.addColorStop(1,'#1d1135');q.fillStyle=gr;q.fillRect(0,0,256,160);q.fillStyle='#eef3fa';q.font='bold 22px sans-serif';q.textAlign='center';q.fillText('CRYPTIC',128,80);q.font='12px sans-serif';q.fillText('Cryptic Book',128,102);});
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(.31,.19),new THREE.MeshBasicMaterial({map:screenTex}));scr.position.set(0,.11,.0055);lid.add(scr);
  const use={pos:new THREE.Vector3(at.x,at.y,at.z),r:1.7,label:'Use your laptop (Cryptic Book)',action:()=>phone?.openLaptop()};
  setInterval(()=>{const own=!!phone?.ownsLaptop;if(own===g.visible)return;g.visible=own;const i=interactables.indexOf(use);if(own&&i<0)interactables.push(use);else if(!own&&i>=0)interactables.splice(i,1);},1000); }
const homeTvAt=homeRooms.tv;const homeTv=mesh(new THREE.PlaneGeometry(homeTvAt.w,homeTvAt.h),new THREE.MeshBasicMaterial({map:civicTvTexture}));homeTv.position.set(homeTvAt.x-.03,homeTvAt.y,homeTvAt.z);homeTv.rotation.y=homeTvAt.yaw;movieTv.register(homeTv,new THREE.Vector3(homeTvAt.x-1.4,homeTvAt.y-1.35,homeTvAt.z),()=>houseAt(player.position,-0.05)===houses[0]&&roomAt(player.position)?.name==='living');   // on the living-room wall, facing the sofa
onlineAccount=createOnlineAccount({client:supabase,active:()=>onlinePlayReady&&!!hosting.room,snapshot:()=>({prog:{...prog},stats:{...stats},inventory,hasBag,adventure:adventureServices.snapshot(),support:supportSkills.snapshot(),supportCounters,monsterQuestKills,heroDungeonKills,villainKills,reputation:reputation.snapshot(),ownedCars:cityServices.snapshot().owned,quests:cityLife.quests.map(q=>({name:q.name,active:q.active,claimed:q.claimed,target:q.target}))})});
applyLayout();
// Open index.html#test to run the simulation without clicking (used for automated checks)
if (location.hash === '#test') { locked = true; startEl.style.display = 'none'; }
if (location.hash === '#test-systems') {   // exercises building collapse, plane crash and a dungeon run
  locked = true; startEl.style.display = 'none';
  setTimeout(() => { collapseBuilding(buildings[5]); crashPlane(vehicles.find(v => v.kind === 'plane')); enterDungeon(gates[0]); }, 1000);
  setTimeout(() => {
    const plane = vehicles.find(v => v.kind === 'plane' && !v.crashed);
    for (let i = 0; i < 400; i++) {   // step the simulation by hand (headless browsers render very few frames)
      updateDungeon(0.05); updateEnemies(0.05); updateEnemyShots(0.05); updateTasks(0.05); updateParticles(0.05);
      updatePlayer(0.05); updateVehicles(0.05); updateGates(0.05); flyPlane(plane, 0.05);
      if (i === 200) psychicGrip();
    }
    document.title = `ok dungeon=${!!dungeon} wave=${dungeon?.wave} mobs=${dungeon?.mobs.length} alive=${dungeon?.mobs.filter(m => m.alive).length} hp=${Math.round(stats.hp)}`;
  }, 3000);
}
const clock = new THREE.Clock();
let lastFrameAt=performance.now(),perfWarmup=0;
// Before a reload: stop the game loop and free the graphics card first, so the old page isn't still rendering
// the whole city while the new one starts (that overlap is what made "Save and reload" lag the computer).
let shuttingDown=false;
function shutDownForReload(message){
  if(shuttingDown)return;shuttingDown=true;locked=false;
  try{document.exitPointerLock();}catch{}
  const cover=document.createElement('div');cover.textContent=message||'Saving and reloading…';
  cover.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#05070b;color:#d6e6ff;font:16px system-ui';
  document.body.append(cover);
  try{renderer.setAnimationLoop?.(null);renderer.dispose();renderer.forceContextLoss();}catch{}
}
function frame() {
  if(shuttingDown)return;
  const nowFrame=performance.now(),frameMs=nowFrame-lastFrameAt;lastFrameAt=nowFrame;perfWarmup+=frameMs;
  if(locked&&!document.hidden&&!manualGraphics&&perfWarmup>5000){const next=qualityGovernor.frame(optimiser.cpuHeavy?Math.min(frameMs,30):frameMs,gfxQuality);if(next)setGraphicsQuality(next,false);}   // steps down when slow, back up when there's room (never above what this device can handle)
  if(document.hidden&&!(onlinePlayReady&&hosting.room)){clock.getDelta();requestAnimationFrame(frame);return;}
  const running=(locked||!!phone?.open||(onlinePlayReady&&!!hosting.room))&&!menuPaused;   // (the action menu pauses the game; using your phone doesn't: the world goes on, the taxi keeps coming)
  const rawDt = Math.min(clock.getDelta(), 0.05);
  let dt = rawDt;
  optimiser.beginFrame(); const simStart = performance.now();
  if (hitStop > 0) { hitStop -= rawDt; dt = 0; }   // freeze the world for a split second on big hits
  if (running) {
    dayTime = (dayTime + dt / DAY_LEN) % 1;
    reconstructionDays += dt / DAY_LEN;
    bg('reconstruction', dt, d => reconstruction.update(reconstructionDays, d));
    for (const c of characters) c.cds = c.cds.map(v => Math.max(0, v - dt));
    dashCd = Math.max(0, dashCd - dt);
    psyCd = Math.max(0, psyCd - dt);
    updatePursuit(dt);
    updateNeeds(dt);
    if (riding) updateRiding(dt);
    else if (!inCar) { updatePlayer(dt); deepCity?.contain(player.position); }   // (Deephaven's glass: checked every frame, not just when the city updates)
    updateHover(dt);
    carControls.update(dt);
    carControls.charge(dt, !!chargers.update(dt, inCar && isRoadVehicle(driving) ? driving : null));
    updateHomeDoor(dt);
    updateFlashlight(); updateBusRide(dt); checkVehicleLicences(); checkHotPlates(dt); conditions?.tick(reconstructionDays); conditions?.update(dt, inCar || !canAct());
    blackMarket?.update(dt); football?.update(dt); doors?.update(dt); walkIns.update(dt); property?.update(); houseVisits?.update(dt); forest.flush(); bg('forest', dt, d => forest.update(d)); woodland?.update(dt, inCar && driving ? driving.group.position : player.position); if (GRASS_TUFTS) { grass.setCount(Math.round((GRASS_DENSITY[gfxQuality] ?? 7000) * optimiser.crowd)); bg('grass', dt, d => grass.update(d, player.position, player.position.y > -1 && Math.abs(player.position.x) < 4000 && !inCivicInterior)); } drivingSchool?.update(dt); hills?.update(dt, inCar && driving ? driving.group.position : null); estate?.update(dt, player.position, inCar && driving ? driving : null);
    bg('military', dt, d => military?.update(d)); bg('spaceWing', dt, d => spaceWing?.update(d)); bg('navyCrew', dt, d => navyCrew?.update(d, (h, m, dd) => animateHumanoid(h, null, m, false, true, dd)));
    soloSaveTimer += dt;
    if (soloSaveTimer > 8) { soloSaveTimer = 0; saveSolo(); }
    updateCityStreaming(dt);
    if (inCivicInterior) updateCivicTv(dt);
    updateSitPrompt();
    updateWaypoint();
    updateTrafficLights(dt);
    updateVehicles(dt);
    race?.update(dt);raceGate?.update(dt);
    bg('parkLife', dt, updateParkLife);
    updateBridgeLift(dt); updateLevelCrossing(dt);
    if(inCar&&driving&&isRoadVehicle(driving))roadLaw.monitorDriving(driving,dt);
    bg('hunterGuilds', dt, d => hunterGuilds.update(d));
    frontier.update(dt,{sky,camera,inSpace:!!spaceCentre?.inSpace,underground:!!(metro?.underground||sewers?.underground||dungeon||inCivicInterior||navy?.rider?.depth>2)});
    updateMilitary(dt);
    border?.update(dt, player.position);
    yabatan?.update(dt);
    bg('powerGrid', dt, d => powerGrid?.update(d)); helipads?.update(dt, player.position); bg('drones', dt, d => drones?.update(d)); bg('lostPeak', dt, d => lostPeak?.update(d));
    venues?.update(dt, { playerPos: player.position, driving: inCar && driving ? driving : null });
    interiors.update(dt);
    walkInThroughDoors(dt);
    updateWeather(dt);
    roomDoors?.update(dt, player.position);
    adminEdit?.update(dt);   // things the admin made work (Edit > Working)
    homeBuilder?.update(dt);
    rain ||= createRain({ scene, camera, count: touchDevice ? 3000 : 9000, splashes: touchDevice ? 110 : 260, groundAt: (x, z) => groundY(x, z, player.position.y + 3),
      sheltered: (x, z) => insideFootprint(x, z) || walkIns.floorAt(x, z, 0.5) != null || !!houseAt({ x, z }, 0.2) });
    rain.set(weatherState === 'rain' || weatherState === 'storm');
    rain.update(dt, { indoors: playerIndoors || camera.position.y < -0.5 || !!deepCity?.inside(player.position.x, player.position.z, player.position.y) || !!spaceCentre?.inSpace || !!metro?.underground || !!sewers?.underground || !!dungeon || inCivicInterior || !!interiors?.active, density: optimiser.crowd });
    updateFirefighters(dt);
    updateFireDamage(dt);
    bg('bats', dt, updateBats);
    bg('insects', dt, updateForestInsects);
    bg('planes', dt, updatePlanes);
    bg('adBalloon', dt, updateAdBalloon);
    updateShips(dt);
    spaceCentre?.update(dt);
    transport.update(dt);
    activeRoadUsers.update(dt);
    for(const v of vehicles)resolveRailCollision(v,v.group.position.clone());
    metro.update(dt,reconstructionDays*DAY_LEN);bg('regionalEnv',dt,()=>regionalEnvironment.update(reconstructionDays*DAY_LEN));bg('ghostIsland',dt,d=>ghostIsland?.update(reconstructionDays*DAY_LEN,d));poisonLand?.update(dt);bg('cityLife',dt,d=>cityLife?.update(d));bg('supportSkills',dt,d=>supportSkills?.update(d));bg('cityServices',dt,d=>cityServices?.update(d));bridgeTraffic?.update(dt);bg('adventure',dt,d=>adventureServices?.update(d));navy?.update(dt);intercityRail?.update(dt);bg('regionalFac',dt,d=>regionalFacilities?.update(d));presidentialResidence?.update(dt,inCar&&driving?driving.group.position:player.position);motorcade?.update(dt,inCar&&driving?driving.group.position:player.position);guardedSites?.update(dt,inCar&&driving?driving.group.position:player.position,motorcade?.positions());bg('worldExp',dt,d=>worldExpansion?.update(d));npcConversations?.update(dt);bg('society',dt,d=>society?.update(d));story?.update(dt);system?.update(dt);bully?.update();shieldJob?.update(dt);hunterKnows?.update(dt);liveCatch?.update(dt);radio?.update();seasons?.update(rawDt,dayTime>.55&&dayTime<.95);updateAdminGod();phone?.update(player.position,!inCar&&!swimming);systemOrb?.update(rawDt);bg('worldIds',dt,d=>worldIds?.update(d));bg('worldRegistry',dt,d=>worldRegistry?.update(d));bg('atlas',dt,d=>atlasWorld?.update(d,player.position));bg('worldWatch',dt,d=>worldWatch?.update(d));for(const b of innovationsBuilt)b.update(dt);
    urban.update(dayTime,dt);
    updateGates(dt);
    updateDungeon(dt);
    updateEnemyShots(dt);
    if (!cine) updateEnemies(dt);        // enemies freeze during ultimate cinematics
    updateProjectiles(dt);
    updateTasks(dt);
    updateParticles(dt);
  }
  worldAudio?.update(running?rawDt:0);
  mobileControls?.update();
  townPlaces.update(inCar && driving ? { position: driving.group.position } : player, inCar, reconstructionDays * DAY_LEN, running ? rawDt : 0);
  kitchen?.update(running ? rawDt : 0); for (const r of houseRoomList) r.update(rawDt); winSys.update(rawDt);
  { const dtm = dayTime % 1; buildingSites?.update(running ? rawDt : 0, siteDaysNow(), player.position, dtm > 0.52 || dtm < 0.02); roadCrew?.update(rawDt, player.position); }
  if (running) {
    circus?.update(rawDt, player.position, !!sitting);
    { const dtm = dayTime % 1, night = dtm > 0.52 || dtm < 0.02; funfair?.update(rawDt, player.position, night); slum?.update(rawDt, player.position); skyCity?.update(rawDt, player.position); bg('shipyard', rawDt, d => shipyard?.update(d)); bg('deepCity', rawDt, d => deepCity?.update(d, player.position)); wilds?.update(rawDt, player.position); rent?.tick(); fairExtras?.update(rawDt, player.position, night); ventura?.update(rawDt, player.position, night); recCentre?.update(rawDt, player.position); bg('grandPark', rawDt, d => grandPark?.update(d, player.position, night)); bg('flowerPark', rawDt, d => flowerPark?.update(d, player.position, night)); bg('homePark', rawDt, d => homePark?.update(d, player.position, night)); bg('beachLife', rawDt, d => beachLife?.update(d, player.position)); resortBeach?.update(rawDt, player.position, swimming); bg('hospitalPlus', rawDt, d => hospitalPlus?.update(d, player.position)); bg('portPlus', rawDt, d => portPlus?.update(d, night)); navyPlus?.update(rawDt, player.position); venueFences?.update(rawDt, player.position); }
    if (sitting && activeSitSpot?.follow) { const p = activeSitSpot.follow(); player.position.set(p.x, p.y - 0.98, p.z); if (p.yaw != null) player.rotation.y = p.yaw; }   // carried round on a fairground ride
    superstore?.update(rawDt, player.position);
    const extraWear = []; for (const s of buildingSites?.sites || []) if (s.t < 0.45) { if (s.gateRoad === undefined) { s.gateRoad = null; for (let b = -16; b > -46; b -= 2) { const [x, z] = s.F.at(0, b); if (isRoadAt(x, z)) { s.gateRoad = { x, z, rate: 0.35 }; break; } } } if (s.gateRoad) extraWear.push(s.gateRoad); }   // site lorries chew up the road by the gate
    recovery?.update(rawDt, { driving: inCar ? driving : null, employed: !!careers?.job?.tow }); bg('university', rawDt, d => university?.update(d, player.position));
    roadWear?.update(rawDt, { vehicles, playerPos: player.position, weather: weatherState, driving: inCar ? driving : null, extraWear });
  }
  if(running) harbour.update(reconstructionDays * DAY_LEN, rawDt);
  movieTv?.update();
  onlineAccount?.update(rawDt);
  roomChat.update(rawDt);
  const simMs = performance.now() - simStart;
  updateCamera(running ? rawDt : 0);
  updateWorldLight(running ? dt : 0);
  updatePops(running ? rawDt : 0);
  updateLabels();
  onlinePlayers?.update(rawDt);
  drawSpeedLines(rawDt);
  updateHud(running ? rawDt : 0);
  perfBudget.applyViewDistance();
  perfBudget.update(rawDt, frameMs, running);
  // Full-screen menus (sign-in, main menu, birth roll, class pick, loading) cover the
  // whole canvas: drawing the city behind them every frame only burns battery/CPU.
  seatedResidents?.update(rawDt); neighbours?.update(rawDt);
    OBST.length = 0; for (const v of vehicles) if (!v.disabled) OBST.push(v.group.position); OBST.push(player.position); updateRoadWorks(rawDt); roamTraffic.update(hitStop > 0 ? 0 : rawDt); actionMenu.update(rawDt, { moved: playerMoving }); if (REAL_BODIES) people.update(hitStop > 0 ? 0 : rawDt); syncPlayerHeld(); syncArmour(); updateDroppedBag(rawDt);
  if(lensJob){const j=lensJob;lensJob=null;j(coveredByOverlay());}if(lensLive)try{lensLive(coveredByOverlay());}catch{lensLive=null;}   // the phone camera's viewfinder: drawn just before the game view, which then covers it
  if(homeMirror)homeMirror.visible=(player.visible||!!openingActs?.atHome())&&camera.position.distanceTo(homeMirror.position)<3.2;   // (with no body to show, e.g. the film's first-person shots, it stays a plain shiny glass)
  playerInjuries.update(soloMode?(system?.injury?.()||0):0);
  let drawMs=0;if(!coveredByOverlay()){if(++shadowFrame%optimiser.shadowEvery===0)renderer.shadowMap.needsUpdate=true;const d0=performance.now();renderer.render(scene, camera);drawMs=performance.now()-d0;}
  optimiser.sample(simMs, drawMs, frameMs, rawDt, locked && !document.hidden && perfWarmup > 5000);
  requestAnimationFrame(frame);
}
const OVERLAY_IDS=['auth','menu','spawn','classSelect','gameLoading'];
let overlayCheckAt=0,overlayCovered=true;
function coveredByOverlay(){const now=performance.now();if(now-overlayCheckAt<250)return overlayCovered;overlayCheckAt=now;overlayCovered=overlayScan();return overlayCovered;}
function overlayScan(){for(const id of OVERLAY_IDS){const el=document.getElementById(id);if(el&&el.isConnected&&!el.hidden&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden')return true;}return false;}
doors?.adopt();   // buildings registered after buildDoors (venues, Northhaven, regional police, university, ...) get their door too
{ // Keep every doorway clear. Lamp posts and traffic lights found inside a building were pushed out to its nearest
  // wall (see "Nothing that belongs on the street" above), before most doors existed, so some landed right in front
  // of a door (Ashford School's lamp stood 0.5 m from its glass). Now that every door is placed, anything standing in
  // front of one slides along the wall until it is clear of the doorway.
  const clearOf = p => { for (const d of doors?.doors || []) { const f = d.f; if (!f || !d.g) continue;
    const ox = p.x - d.g.position.x, oz = p.z - d.g.position.z, out = ox * f.nx + oz * f.nz, along = ox * f.nz - oz * f.nx, half = (d.W || 2.6) / 2 + 1.2;
    if (out < -0.5 || out > 3 || Math.abs(along) >= half) continue;
    const shift = (along < 0 ? -half : half) - along; p.x += f.nz * shift; p.z -= f.nx * shift; return true; } return false; };
  lampSpots.forEach((p, i) => { if (clearOf(p)) placeLampInstance(i, p); });
  for (const t of trafficLights) { const p = { x: t.root.position.x, z: t.root.position.z }; if (clearOf(p)) { t.root.position.x = t.x = p.x; t.root.position.z = t.z = p.z; } }
}
if (window.__aw) window.__aw.diagnostics = { buildings, civicBuildings, planeBlocks, doors, transport, intercityRail, reputation, society, peds };
boot().catch(error=>window.gameLoading?.fail(error.message,error.stack));
frame();
