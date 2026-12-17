// Everything specific to one robot lives in this file. For the next season: copy the site,
// replace this file, the pictures in img/ and the model. index.html, app.js and viewer.js stay as they are.
window.ROBOT = {
  name: 'ECLIPSE', number: '6431', team: 'NoktaParantez', season: 'REEFSCAPE 2025', project: 'Offseason 2026 project',
  line: 'One intake for Coral and Algae, carried by a pivoting two-stage elevator.',
  facts: [['28 × 28 in', 'frame'], ['16', 'Kraken motors'], ['2-stage', 'cascade elevator'], ['4', 'CANrange sensors']],

  // The team CAD: a STEP export sorted into subsystems and slimmed down for the web. Parts are named subsystem_number.
  // src is the uploaded copy of eclipse.glb; on your own host, point it at that file instead.
  model: {src: 'media/eclipse.glb', bytes: 10621668, map: [['^drivebase', 'drivebase'], ['^pivot', 'pivot'], ['^elevator', 'elevator'], ['^wrist', 'wrist'], ['^intake', 'intake']], fallback: 'drivebase',
    // joint axes measured in the CAD, in units of 100 mm: x forward from the chassis center, y up from the floor
    kin: {pivot: [-2.44, 3.382], wrist: [.833, 9.707], angle: 67.84, coral: [2.992, 10.344], ball: [2.612, 13.382]}},
  modelNote: 'Simplified model. The full CAD could not load.',
  view: [1, 0.38, 1.15],

  // explode: direction each subsystem moves in the exploded view, in units of 100 mm. view: camera direction when isolated.
  subs: [
    {id: 'drivebase', name: 'Drivebase', explode: [0, -1.8, 0], view: [1, .95, 1.1]},
    {id: 'pivot', name: 'Pivot', explode: [-2.8, .9, 0], view: [.75, .35, 1.3]},
    {id: 'intake', name: 'Intake', explode: [4.4, 2.6, 0], view: [1.3, .35, .9]},
    {id: 'wrist', name: 'Wrist', explode: [2.0, 3.2, 0], view: [.5, .5, 1.3]},
    {id: 'elevator', name: 'Elevator', explode: [.4, 2.4, 0], view: [.35, .45, 1.3]}
  ],

  // Top speeds are computed from these numbers in app.js. rpm: published free speed, trapezoidal commutation.
  speeds: {title: 'Top speeds',
    lead: 'What each mechanism could reach with its motors at free speed. Real motion is slower, because the motors also have to accelerate the robot and carry load.',
    rpm: {X60: 6000, X44: 7758},
    drive: {ratio: 5.90, wheel: 0.1016}, radius: 0.4089, pivot: 120, wrist: 59.85, intake: {ratio: 3.5, wheel: 0.0508}, side: {ratio: 9.852, wheel: 0.1016}, extend: {ratio: 6, teeth: 22, pitch: 0.00635},
    note: 'Drive wheels are 4 in (101.6 mm). #25 chain has a 6.35 mm pitch.',
    links: [['Kraken X60 data', 'https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/overview-and-features/motor-performance'], ['Kraken X44 data', 'https://docs.wcproducts.com/welcome/electronics/kraken-x44/kraken-x44-motor/overview-and-features/motor-performance']]},

  // The pinned robot follows these steps. sub: which subsystem to isolate. big: the figure behind the robot.
  steps: [
    {id: 'robot', title: 'The robot', sub: null, explode: 1,
      lead: 'The A-frame carries the main pivot above the chassis. From that axis, the elevator extends toward the target and carries the wrist and intake at its tip.',
      index: [['drivebase', 'Moves and turns the entire robot on the field.'], ['pivot', 'Rotates the elevator about the main shaft.'], ['intake', 'Grips Algae, or collects and centers Coral.'], ['wrist', 'Rotates the intake relative to the elevator.'], ['elevator', 'Changes the distance from the pivot to the wrist.']]},
    // t: pivot angle, d: travel of each stage (x 100 mm), p: wrist turn from the CAD pose. Solved from the CAD geometry.
    {id: 'motion', title: 'In motion', sub: null, explode: 0, view: [.42, .16, 1.3],
      lead: 'Keep scrolling. The pivot, elevator and wrist move together to reach each position, and the numbers beside the robot follow along.',
      note: 'Positions are worked out from the CAD and the size of the game pieces. They are examples, not the robot’s programmed setpoints.',
      poses: [
        {name: 'Ready', text: 'The elevator is retracted and the intake faces forward. From here, any pickup is one move away.', q: {t: 67.84, d: 0, p: 0}},
        {name: 'Coral from the floor', text: 'The elevator comes down almost level, just above the battery. The lower row meets the end of the pipe and draws it in between the side wheels.', q: {t: -2.2, d: .28, p: -.5, coral: 1}},
        {name: 'Coral Station', text: 'The pivot lifts the same opening to the chute and tilts it to the chute’s 55° slope. The wrist barely has to move.', q: {t: 55.2, d: 1.03, p: -2.9, coral: 1}, swap: 1},
        {name: 'Reef L3', text: 'Both stages run out and the wrist folds the intake down, so the pipe lines up with the 35° branch.', q: {t: 53.9, d: 3.88, p: -91.5, coral: 1}},
        {name: 'Algae from the Reef', text: 'The two rows face the ball and pinch it. Then the arm draws back and pulls it off the branches.', q: {t: 61.6, d: 2.12, p: -55.8, ball: 1}},
        {name: 'Barge net', text: 'Pivot up, both stages extended. The wrist aims the opening so the rollers can send the ball up into the net.', q: {t: 72.3, d: 4.97, p: 3.5, ball: 1}}]},
    {id: 'drivebase', title: 'Drivebase', sub: 'drivebase', big: ['5.90:1', 'swerve drive reduction'],
      lead: 'Four swerve modules let ECLIPSE move sideways while facing the Reef. The frame carries the A-frame, the electronics and the heading sensor.',
      stats: [['8 × X60', 'drive and steering'], ['18.75:1', 'steering'], ['408.9 mm', 'module radius']],
      list: [
        ['4 × SDS MK4n modules with L2+ gearing', ['One Kraken X60 drives each module, a second steers it', '4 in (101.6 mm) Colson wheels']],
        ['28 × 28 in (711.2 mm) frame, excluding bumpers', ['50 × 25 mm box tube with 2 mm walls', 'Two inner rails, 280 mm apart, carry the A-frame legs', 'One 5 mm bellypan closes the bottom across the whole frame']],
        ['Battery at the front, pivot at the back', ['The battery sits 247 mm ahead of center and the pivot axis 244 mm behind it, so one helps balance the other']],
        ['Electronics stay low, inside the rails', ['PDP 2.0, roboRIO, radio, two Mini Power Modules and Rubik Pi 3 vision computers', 'CTRE Pigeon 2.0 at the exact chassis center']]],
      pics: [{src: 'img/cad-drivebase.webp', w: 1500, h: 1500, alt: "Top view of the drivebase CAD with the electronics in orange", cap: "Drivebase from above, front at the top. Electronics in orange.", pins: [["Battery", 50, 12, "r"], ["roboRIO", 87, 36.5, "l"], ["Rubik Pi 3", 87, 55, "l"], ["PDP 2.0", 50, 72, "r"], ["Radio", 75, 85.5, "l"], ["Pigeon 2.0", 50, 47.9, "r"], ["Main breaker", 12.9, 41.6, "r"]]}],
      anim: 'swerve', animCap: 'Every module steers on its own, so the robot can move in any direction while the front keeps facing the Reef, or spin in place.',
      chassis: {frame: 711.2, frameText: '711.2 mm (28 in)', base: 578.256, sensor: 'Pigeon 2.0'}, cap: 'Top view. Orange dots mark the steering axes. Module outlines are schematic.',
      links: [['SDS MK4n', 'https://www.swervedrivespecialties.com/products/mk4n-swerve-module'], ['L2+ gearing', 'https://andymark.com/products/sds-mk4n-swerve-modules-assembled-no-gear-ratio-l3-5-36-1-motor-pinon-type-kraken'], ['Pigeon 2.0', 'https://store.ctr-electronics.com/products/pigeon-2']]},
    {id: 'pivot', title: 'Pivot', sub: 'pivot', big: ['120:1', 'pivot reduction'],
      lead: 'The main pivot rotates the entire elevator. The A-frame supports the pivot shaft and transfers the elevator load into the chassis.',
      stats: [['2 × X60', 'on one gearbox'], ['338 mm', 'axis above the floor'], ['10 turns', 'per motor for 30° of pivot']],
      list: [
        ['Four reductions multiply to 120:1', ['Gears: 12T to 60T, 22T to 44T, 20T to 60T', 'Chain: 15T to a 60T sprocket on #35H', '5 × 2 × 3 × 4 = 120']],
        ['A-frame of 50 × 25 mm box tube', ['Front legs lean at 45° to brace the elevator, rear legs stand at 80°', '4 mm gusset plates at the top, 3 mm at the feet']],
        ['45 mm pivot shaft', ['Two ball bearings, 58 mm outside and 7 mm wide, carry the rotation', 'The 187 mm sprocket sits on the same axis, beside the elevator']],
        ['Load grows with horizontal reach', ['Doubling the horizontal distance to the wrist’s center of mass doubles the torque from its weight']]],
      pics: [{src: 'img/cad-pivot.webp', w: 1500, h: 1150, alt: "A-frame pivot CAD with the gear train, chain and large sprocket in orange", cap: "The full 120:1 path in orange, from the motors to the pivot sprocket.", pins: [["Two X60", 34, 84, "l"], ["12T to 60T", 39.5, 74, "r"], ["22T to 44T", 39, 66, "r"], ["20T to 60T", 32, 56, "l"], ["#35H chain", 38, 34, "l"], ["60T", 70.5, 24, "r"]]}],
      anim: 'pivot', animCap: 'Both motors feed one gearbox. Watch how many turns they need for a small pivot move.'},
    {id: 'intake', title: 'Intake and wrist', part: 'Coral intake', sub: 'intake', big: ['9.85:1', 'each side roller'],
      lead: 'The intake picks up Coral from the floor and the Coral Station, and Algae from the floor and the Reef. The same end effector scores both.',
      stats: [['1 × X60', 'both rows, 3.5:1'], ['2 × X44', 'side rollers, 9.85:1'], ['4 wheels', 'hold the pipe from its corners']],
      list: [
        ['Lower flex wheels draw the pipe in', ['Each row has ten 2 in wheels, 12.7 mm wide, on a ½ in hex shaft']],
        ['Side rollers center it', ['Four 4 in compliant wheels, two per side, one behind the other 85 mm apart', 'They leave an 89 mm gap for a 114.3 mm pipe. One pair sits in front of the pipe’s center and one behind, so the four wheels cradle it and press in about 3.6 mm each', 'Each side has its own Kraken X44: 9T to 38T, then 18T to 42T']],
        ['Four CANrange sensors find the pipe', ['Three sit in a line across the top, 85 mm apart', 'The fourth sits below them on the centerline']],
        ['Two ways to collect', ['Floor: the elevator lowers the wrist until the lower row touches the pipe', 'Coral Station: the elevator raises the same opening to the incoming pipe']]],
      pics: [{src: 'img/cad-intake.webp', w: 1500, h: 1400, alt: "Front view of the intake CAD with a Coral pipe between the orange side wheels", cap: "Looking into the intake. The pipe is drawn at full size, so you can see how the wheels close in around it.", pins: [["Upper row", 72, 27.5, "r"], ["Lower row", 30, 34, "l"], ["4 in wheel", 75.5, 64.7, "r"], ["Coral", 50, 15, "r"]]}],
      film: {src: 'media/coral.mp4', poster: 'img/film-coral.webp', w: 1080, h: 810, alt: 'Film of the intake CAD: a Coral pipe comes in off-center and the orange side wheels pull it straight and to the middle.',
        cap: 'Whichever side the pipe comes in on, that side’s wheels meet it first and walk it back to the middle. Rendered from our CAD and slowed down.'}},
    {id: 'algae', part: 'Algae super pinch', sub: 'intake', view: [1.1, .9, -.9], big: ['3.5:1', 'both flex-wheel rows'],
      lead: 'Algae is large enough to touch both rows of flex wheels. The two rows grip the curved surface together, using the lower row that also collects Coral.',
      list: [
        ['One Kraken X60 drives both rows in opposite directions', ['A 12T pinion turns a 42T gear for 3.5:1', 'A pair of 28T gears reverses one row, so both pull the ball inward', 'A belt on 15T pulleys runs out to each row']],
        ['The rows sit 183 mm apart', ['That is under half the ball’s 16.25 in (413 mm) diameter, so both rows bear on its front face', 'The 2 in wheels flex to follow the surface']],
        ['Floor: the wrist presents both rows to the side of the ball'],
        ['Reef: pivot and elevator bring the grip up, then the arm pulls the ball off the branches'],
        ['Barge: pivot and extension lift to net height, and the wrist aims the opening']],
      pics: [{src: 'img/cad-rows.webp', w: 1500, h: 1250, alt: "Intake CAD with the roller gears and belts in orange", cap: "The shared roller drive in orange. The second belt runs on the far side.", pins: [["42T gear", 60.5, 54, "r"], ["Upper belt", 69.5, 37, "l"]]}],
      film: {src: 'media/algae.mp4', poster: 'img/film-algae.webp', w: 1080, h: 810, alt: 'Film of the intake CAD from behind: an Algae ball rolls over the lower orange row until the upper row catches it, then both rows hold it and send it back out.',
        cap: 'The ball meets one row first and rolls over it until the other row catches it too. To score, both rows reverse. Rendered from our CAD and slowed down, with one side plate hidden.'}},
    {id: 'wrist', part: 'Wrist', sub: 'wrist', big: ['59.85:1', 'wrist reduction'],
      lead: 'The wrist rotates the whole end effector relative to the elevator, so the intake can keep facing the same way while the pivot moves.',
      stats: [['1 × X44', 'mounted on the intake'], ['Twin #25', 'chains on the last stage'], ['3.3 turns', 'of the motor for 20°']],
      list: [
        ['Four reductions multiply to 59.85:1', ['Gears: 9T to 38T, then 20T to 56T', 'Chain: 16T to 36T twice, on #25H']],
        ['Two chains share the last and most loaded stage', ['Twin 36T sprockets stay fixed to the elevator tip, and the intake walks around them']],
        ['Cam chain tensioner', ['Two cams push a shaft of 16T idlers into the chains', 'It takes up slack without moving the gearbox']],
        ['Raise the pivot by 20° and the wrist turns back 20° to hold the intake angle']],
      pics: [{src: 'img/cad-wrist.webp', w: 1500, h: 1150, alt: "Wrist gearbox CAD with gears and sprockets in orange", cap: "Wrist gear train in orange. The outer plates are shown as glass.", pins: [["9T", 43, 29, "r"], ["38T", 56, 42, "r"], ["56T", 49, 73, "l"], ["36T", 39, 21, "l"], ["Twin 36T", 73.5, 52, "r"]]}]},
    {id: 'elevator', title: 'Elevator', sub: 'elevator', big: ['6:1', 'extension reduction'],
      lead: 'The elevator pivots and extends to bring the intake to each piece and each scoring position. Its extension gearbox rides on the pivot and elevator assembly.',
      stats: [['2 × X60', 'extension drive'], ['23.3 mm', 'stage 1, per motor turn'], ['46.6 mm', 'wrist, per motor turn']],
      list: [
        ['Three nested levels of box tube with 2 mm walls', ['Base: two 50 × 25 mm tubes, 622 mm long', 'Stage 1: two 50 × 25 mm tubes, 620 mm long', 'Stage 2: one 50 × 50 mm tube, 650 mm long, on the centerline']],
        ['Eight bearing blocks guide the stages', ['Each block holds two 19 mm and two 16 mm ball bearings, 32 in total', 'One size rolls on the face of the tube, the other on its edge']],
        ['6:1 gear train', ['14T to 44T, then 22T to 42T', 'A 22T #25 sprocket moves stage 1 by 139.7 mm per output turn']],
        ['Two-stage cascade', ['#25H chain runs in a loop between sprockets 570 mm apart and pulls stage 1', 'Dyneema rope moves stage 2 as stage 1 travels, so the wrist gains both']],
        ['6 mm side plates tie the tubes, gearbox and pivot together']],
      pics: [{src: 'img/cad-extend.webp', w: 1500, h: 1150, alt: "Elevator extension gearbox CAD with gears and chain in orange", cap: "Extension gearbox in orange. The side plate is shown as glass.", pins: [["14T", 28, 67, "l"], ["44T", 38.5, 68, "r"], ["42T", 39.5, 55, "r"], ["22T, #25", 29, 45, "l"]]}, {src: 'img/cad-stages.webp', w: 1500, h: 1150, alt: "Top of the elevator CAD with the bearing blocks in orange", cap: "Top of the elevator, with the bearing blocks that guide each stage in orange.", pins: [["Bearing block", 44, 38, "l"], ["Stage 2", 57, 31, "r"], ["22T sprocket", 55, 63, "r"]]}],
      anim: 'cascade', animCap: 'When stage 1 moves, the rope moves stage 2 as well, so the wrist gains both travels. Lengths are illustrative.'}
  ],

  // Adapted from Team 2910's 2025 tech brief at the team's request. Programming should confirm each line for ECLIPSE.
  software: {title: 'Software',
    lead: 'The driver picks what to do. The robot works out how to get there, moves every joint together and checks the piece before it lets go.',
    cards: [
      ['State machine', 'A custom finite state machine coordinates the robot. An Xbox button asks for a state, and the superstructure hands out the work to the drivebase, pivot, elevator, wrist and intake.'],
      ['Vision', 'PhotonVision reads AprilTags to correct the robot’s position on the field. The Pigeon 2.0 at the chassis center supplies heading.'],
      ['Signals and logging', 'Hardware signals are read on their own thread and recorded through AdvantageKit.'],
      ['Driver feedback', 'LEDs show the current robot state, so the driver can keep watching the field.']],
    autoTitle: 'Automated Coral scoring and Reef Algae pickup',
    auto: [
      ['The driver chooses', ['Left or right branch at L2, L3 or L4, or the L1 trough', 'For Algae, the robot sets the L2 or L3 height itself from the Reef face']],
      ['The robot picks the Reef face', ['By position: the face closest to where odometry places the drivebase', 'By rotation: the 60° angle closest to the gyro heading, confirmed by the AprilTags in view']],
      ['It drives and moves the arm', ['The drivebase aligns to the face while pivot, elevator and wrist go to the scoring pose']],
      ['It finishes within tolerance', ['Coral: releases the pipe onto the branch', 'Algae: grips the ball, then backs away from the Reef']]],
    loopTitle: 'Active Coral centering',
    loop: [['Measure', '4 × CANrange', 'Time-of-flight sensors return distances to the Coral. Together they show how the pipe sits relative to center.'], ['Correct', '2 × Kraken X44', 'Each side roller gets its own command, so one side can feed differently from the other.'], ['Check again', 'Robot controller', 'The sensors read the new position. The controller can reduce the correction as the pipe approaches center.']],
    links: [['CTRE CANrange', 'https://store.ctr-electronics.com/products/canrange'], ['PhotonVision target data', 'https://docs.photonvision.org/en/latest/docs/programming/photonlib/getting-target-data.html']]},

  hardware: {title: 'Every motor on ECLIPSE',
    lead: 'Eight Krakens drive and steer the swerve modules. The other eight position the elevator and wrist or turn the intake rollers.',
    // assembly, X60 count, X44 count, reduction, output
    motors: [['Swerve drive', 4, 0, '5.90:1', 'MK4n L2+, Colson wheels'], ['Swerve steering', 4, 0, '18.75:1', 'MK4n steering gears'], ['Elevator pivot', 2, 0, '120:1', '#35H chain'], ['Elevator extension', 2, 0, '6:1', '#25H chain, Dyneema rope'], ['Wrist', 0, 1, '59.85:1', '#25H chain, cam tensioner'], ['Horizontal intake', 1, 0, '3.5:1', 'Two rows of 2 in flex wheels'], ['Coral side rollers', 0, 2, '9.85:1', 'One motor per side']],
    note: 'Ratios are motor turns per output turn. The extension ratio applies to the gearbox output. Each Coral side roller has its own 9.85:1 reduction.'},
  goals: {title: 'Goals and priorities',
    // These two lines appear as soon as they are filled in.
    mission: '', seasonGoal: '',
    principles: [['One intake, both pieces', 'A single end effector handles Coral and Algae.'], ['Three motions, three controls', 'Pivot, extension and wrist each move on their own.'], ['Correct the piece in the intake', 'Side rollers center the Coral before we score.']],
    mustTitle: 'What the robot must do',
    must: ['Intake Coral from the floor', 'Intake Coral from the Coral Station', 'Score Coral on Reef L1–L4', 'Intake Algae from the floor', 'Intake Algae from the Reef', 'Score Algae in the Barge net']},

  // Icon names: web, photo, video.
  social: [['web', 'Team website', 'https://6431.hisarschool.k12.tr/about#h.p_BrIxf4ORaDFe'], ['photo', '@noktaparantez6431', 'https://www.instagram.com/noktaparantez6431', 'Instagram: noktaparantez6431'], ['video', 'Hisar CS on YouTube', 'https://www.youtube.com/@hisarcs2526']],
  credits: 'CAD and robot specifications by Team 6431 NoktaParantez. ECLIPSE shares its general layout with Team 6995’s 2025 robot. The flow of this binder and its software chapter are adapted from Team 2910’s 2025 tech brief for SPECTRE.'
};
