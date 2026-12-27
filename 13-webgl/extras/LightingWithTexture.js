/**
 * @file
 *
 * <b style="font-size: 150%;">Summary</b> (<a href="../images/aod.mp4">"Navigare Hash Globe"</a> [*])
 *
 * <p>This work describes Navigare, an application that employs Computer Graphics to present Geomatics
 * concepts to the general public. Its interface is composed of a 3D globe and a 2D map, both of which are
 * synchronized to display the same location. A set of predefined historical sites is presented, and users can
 * select two locations to trace a loxodrome or orthodrome path between them or calculate their distances.
 * The application also provides information about <a href="../images/Bunny.mp4">each historical site</a>,
 * including its name, country, longitude, latitude, and a brief description of its significance.
 * A Timeline of historical figures is also available, allowing
 * users to explore the lives and contributions of notable individuals throughout history.</p>
 * Navigare is {@link https://choosealicense.com/licenses/lgpl-3.0/ open source}
 * and offers the following functionalities:</p>
 * <ol>
 * <li>Equirectangular and Mercator projection viewer using lighting combined with
 * {@link https://web.engr.oregonstate.edu/~mjb/cs550/PDFs/TextureMapping.4pp.pdf texture mapping}
 * written in {@link http://vanilla-js.com/ Vanilla JavaScript} and {@link https://get.webgl.org/ WebGL}.</li>
 * <br>
 * <li>Dual-View Synchronization: It utilizes WebGL to
 * manage a 3D globe view while simultaneously maintaining a 2D Mercator
 * or Equirectangular projection map. Actions taken on either interface update the
 * other instantly using shared coordinate states.</li>
 * <br>
 * <li>Auto Rotation: {@link https://dominicplein.medium.com/extrinsic-intrinsic-rotation-do-i-multiply-from-right-or-left-357c38c1abfd intrinsic} (around local axes)
 * or {@link https://www.mauriciopoppe.com/notes/computer-graphics/transformation-matrices/rotation/euler-angles/ extrinsic} (around global axes);
 * around <b>X</b>-axis, <b>Y</b>-axis (parallel), <b>Z</b>-axis or
 * <b>q</b>-{@link updateCurrentMeridian meridian}.</li>
 * <br>
 * <li>Arcball Paradigm: <a href="/cwdc/13-webgl/extras/doc/ArcBallPresentation.pdf"> natural rotation</a>
 *  using the mouse or touch and necessary to display the historical {@link event:pointermove-textimg tooltips} (globe should stay still).</li>
 * <br>
 * <li>{@link pointsOnLoxodrome Loxodrome} and {@link pointsOnGreatCircle orthodrome} tracer: Draw
 * <a href="../images/Baghdad-Osaka.png">paths</a> on the map and globe
 * when the user selects two points (by clicking either on the map or globe) to get their
 * {@link https://www.ibm.com/docs/en/informix-servers/12.10.0?topic=data-geographic-coordinate-system GCS} coordinates (longitude and latitude).
 * The {@link bearingAngle bearing angle} ({@link getAzimuthAndLoxodromeDistance azimuth}) is measured from the
 * {@link previousLocation previous} to the {@link currentLocation current location}.
 * Loxodrome {@link event:changeLoxodromecheckBox checkbox} must be checked in the interface.</li>
 * <br>
 * <li>Around the World in 618 <a href="../images/Bunny.mp4">Historical Figures</a>:
 * presents a summary of each location visited by using the {@link event:keydown arrow keys} or
 * {@link event:pointerup-theCanvas clicking} on the bottom right or left
 * of the globe canvas (to advance or recede).</li>
 * <br>
 * <li>Dial Earth: type a pair of {@link GCS latitude and longitude} coordinates and press enter
 * to go to the {@link handleDMS selected destination} on the map and <a href="../images/SanFrancisco.png">globe</a>;
 * type a string with more than three characters to get a {@link event:searchKeydown list} of <a href="../images/search.png">matched sites</a>.
 * Additionally, press the <em>[≈ Site]</em> button to go to the {@link closestSite closest} historical site.</li>
 * <br>
 * <li>Mobile Friendly: {@link https://en.wikipedia.org/wiki/Responsive_web_design responsive interface design}
 * for running on <a href="../images/Cape_Horn-Kurgan.png">phones</a> and
 * <a href="../images/Vladvostok.png">tablets</a>.</li>
 * <br>
 * <li> <a href="../LightingWithTextureV.html" style="color: red;">Set sail (run)</a> <i>Navigare</i> Application!</li>
 * <br>
 * <li>The paper: "Navigare Hash Globe"
 * ({@link https://www.researchgate.net/publication/414579259_Navigare_Hash_Globe?channel=doi&linkId=6b0aae308f60e3402e17350e&showFulltext=true DOI: 10.13140/RG.2.2.36489.68967}) is available for download,
 * <a href="../elsevier/navigare/navigare.pdf">single</a> or
 * <a href="../ieee/navigare/navigare.pdf">double</a> column.</li>
 * </ol>
 *
 * [*] Note: according to {@link https://en.wikipedia.org/wiki/Plutarch Plutarch}, the Roman general
 * {@link https://en.wikipedia.org/wiki/Pompey Pompey} in 56 BC when informed about a storm,
 * while sailing to Sicily to transport vital grain to a starving Rome, said to his sailors,
 * "Navigare necesse; vivere non est necesse", which translates to english as "Sailing is necessary; living is not necessary".
 * In 1914, Portuguese poet {@link https://en.wikipedia.org/wiki/Fernando_Pessoa Fernando Pessoa}
 * wrote a {@link https://dominiopublico.mec.gov.br/download/texto/jp000001.pdf poem}
 * and used the verse "Navegar é preciso; viver não é preciso."
 * However, in Portuguese, the word "preciso" means "necessary" but also "precise".
 * Therefore, the translation could also be "Sailing is precise; living is not precise," which points to the necessity of some mathematical
 * knowledge to reach a target location by sea. At last, the song "{@link https://genius.com/Caetano-veloso-os-argonautas-lyrics Os Argonautas}"
 * was written in 1969 by Brazilian composer
 * {@link https://en.wikipedia.org/wiki/Caetano_Veloso Caetano Veloso}.
 *
 * <p><b style="font-size: 150%;">Introduction - for educational purposes only</b></p>
 * <p>This is an application called <a href="../images/mapViewer.mp4"><i>Navigare</i></a> that employs
 * {@link https://en.wikipedia.org/wiki/Computer_graphics Computer Graphics} to present
 * {@link https://en.wikipedia.org/wiki/Geomatics Geomatics} concepts to the general public.
 * As a matter of fact, <i>Navigare</i> implementation became {@link https://www.youtube.com/watch?v=uhiCFdWeQfA overly complicated},
 * but it is similar to <a href="/cwdc/13-webgl/examples/lighting/content/doc-lighting2/index.html">Lighting2</a>,
 * except we define a 3x3 matrix for {@link https://learnopengl.com/Lighting/Materials material properties}
 * and a 3x3 matrix for {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Lighting_in_WebGL light properties}
 * that are passed to the fragment shader as
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/uniform uniforms}.
 *
 * Anyone can edit the {@link lightPropElements light} and {@link matPropElements material} matrices in the global variables to experiment or
 * {@link startForReal} to choose a model and select
 * {@link https://www.scratchapixel.com/lessons/3d-basic-rendering/introduction-to-shading/shading-normals face or vertex normals}.
 * {@link https://threejs.org Three.js} only uses face normals for
 * {@link https://threejs.org/docs/#api/en/geometries/PolyhedronGeometry polyhedra}, indeed.<p>
 *
 * Texture coordinates can be set in each model or {@link https://gamedev.stackexchange.com/questions/197931/how-can-i-correctly-map-a-texture-onto-a-sphere sampled at each pixel}
 * in the {@link https://raw.githubusercontent.com/krotalias/cwdc/main/13-webgl/extras/LightingWithTexture.html fragment shader}.
 * We can also approximate a sphere by subdividing a
 * {@link https://en.wikipedia.org/wiki/Regular_polyhedron convex regular polyhedron} and solving Mipmapping artifact issues
 * by using {@link https://vcg.isti.cnr.it/Publications/2012/Tar12/jgt_tarini.pdf Tarini's} method, in this case.
 * These {@link https://bgolus.medium.com/distinctive-derivative-differences-cce38d36797b artifacts}
 * show up due to the discontinuity in the seam when crossing the line with 0 radians on one side and 2π on the other.
 * Some triangles may have edges that cross this line, causing the wrong mipmap level 0 to be chosen.
 *
 * <p><b style="font-size: 150%;">Before satellites and the {@link https://en.wikipedia.org/wiki/Global_Positioning_System GPS}<p></b>
 * <p>During the {@link https://en.wikipedia.org/wiki/Age_of_Discovery Age of Discoveries}
 * (1418-1620), Portuguese cosmographer
 * {@link https://en.wikipedia.org/wiki/Pedro_Nunes Pedro Nunes}
 * was the first mathematician to propose in 1537
 * the notion of a loxodrome, or course line routes that intersect all meridians with a
 * constant angle defined by a unique compass direction, thus determining a spiral curve
 * headed towards the poles. However, he did not address the problem of determining
 * the azimuth angle for going from
 * a source location to a destination using a map. The Flemish cartographer
 * {@link https://en.wikipedia.org/wiki/Gerardus_Mercator Gerardus Mercator}
 * has given the answer thirty two years later in 1569.</p>
 *
 * <figure>
 *    <img src="../images/Syracuse-Moscow.png" height="256">
 *    <img src="../images/Syracuse-Moscow-map.png" height="256">
 *    <img src="../images/Syracuse-Moscow-cyl.png" height="256">
 *    <figcaption style="font-size: 200%">Syracuse - Moscow (7,396.1 km, Azimuth: 80.19°)</figcaption>
 * </figure>
 *
 * <p>To locate a ship at sea it is necessary to know its latitude and longitude
 * with a good degree of accuracy. Two tools were used to determine the latitude: the
 * {@link https://en.wikipedia.org/wiki/Astrolabe astrolabe} and the
 * {@link https://en.wikipedia.org/wiki/Sextant sextant}.
 * The {@link https://www.skyatnightmagazine.com/top-astronomy-kit/astrolabe astrolabe}
 * measured the altitude of the sun at noon or
 * the altitude of a star at night.
 * The sextant was used to measure the angle between a celestial object and the horizon.
 * Both tools allowed sailors to determine their latitude with reasonable accuracy.
 * However, determining longitude remained a challenge until the development of accurate
 * marine chronometers in the 18th century.</p>
 *
 * The {@link https://en.wikipedia.org/wiki/Sextant navigation sextant}
 * invented in 1731 independently by
 * {@link https://en.wikipedia.org/wiki/John_Hadley John Hadley}
 * and {@link https://en.wikipedia.org/wiki/Thomas_Godfrey_(inventor) Thomas Godfrey}
 * was used to measure the angle between a celestial object and the horizon.
 * It was a crucial tool for determining latitude at sea,
 * allowing sailors to calculate their position north or south of the equator.
 * By measuring the angle of the sun at noon or the angle of a star at night,
 * navigators could determine their latitude with reasonable accuracy.
 *
 * <p>The first marine timekeeper to address the longitude problem at sea was
 * {@link https://en.wikipedia.org/wiki/John_Harrison John Harrison's H1},
 * completed in 1735. It used a pair of linked balance bars
 * and temperature-compensating parts to keep accurate time on a rocking ship.
 * It allowed sailors to compare local time with home port time
 * ({@link https://en.wikipedia.org/wiki/Greenwich_Mean_Time Greenwich Mean Time})
 * to find exact east-west positions.
 *
 * <p>Prior to the invention of the marine chronometer, sailors relied on
 * {@link https://en.wikipedia.org/wiki/Dead_reckoning dead reckoning}
 * and {@link https://en.wikipedia.org/wiki/Lunar_distance_(navigation) celestial navigation}
 * to estimate their longitude. As a consequence,
 * disasters like the
 * {@link https://www.bbc.com/travel/article/20210729-the-british-shipwreck-that-changed-the-world Scilly Naval Disaster}
 * and diseases like {@link https://www.usni.org/magazines/naval-history-magazine/2023/august/ansons-voyage scurvy}
 * were common among sailors during long voyages.</p>
 *
 * <p><b style="font-size: 150%;">Computer Graphics for Tracing Courses</b></p>
 *
 * <p>To display a globe on the screen, its initial position should take into account the {@link https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/ obliquity}
 * of the earth ({@link viewMatrix 23.44°}) and illumination parameters, such as the
 * {@link https://en.wikipedia.org/wiki/Phong_reflection_model Phong highlight} position.
 * In <i>Navigare</i>, the highlight projects onto the {@link https://en.wikipedia.org/wiki/Equator equator line}
 * if the user has not interacted using the {@link http://courses.cms.caltech.edu/cs171/assignments/hw3/hw3-notes/notes-hw3.html#NotesSection2 Arcball}.
 * If {@link https://www.php.net PHP} is running on the {@link https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_web_server HTTP server},
 * then any image file in directory <a href="/cwdc/13-webgl/extras/textures">textures</a>
 * will be available in the {@link readFileNames menu}. Otherwise ({@link https://pages.github.com GitHub pages}),
 * only the images listed in the HTML file.<p>
 *
 * <figure>
 *      <a href="../images/Southampton-Titanic-ocean-bottom.png"><img src="../images/Southampton-Titanic-ocean-bottom.png" height="216"></a>
 *      <a href="../images/Southampton-Titanic-ocean-bottom-chart.png"><img src="../images/Southampton-Titanic-ocean-bottom-chart.png" height="216"></a>
 *      <figcaption style="font-size: 150%">Ocean bottom as texture: <br>Southampton - Titanic resting place (3,790.4 km, AZ: 254.65°)</figcaption>
 * </figure>
 *
 * <figure>
 *      <a href="../images/NYC-Istanbul.png"><img src="../images/NYC-Istanbul.png" height="236"></a>
 *      <a href="../images/NYC-Istanbul-chart.png"><img src="../images/NYC-Istanbul-chart.png" height="236"></a>
 *      <figcaption style="font-size: 150%">Tectonic plates as texture: <br>New York City - Istanbul (8,069.4 km, AZ: 89.78°)</figcaption>
 * </figure>
 *
 * <p>Chart maps are images laid onto a sphere as textures and should have an aspect ratio of 2:1 for equirectangular projections
 * or 1:1 (squared) for Mercator projections. Finding high-resolution, good-quality,
 * and free {@link https://www.axismaps.com/guide/map-projections cartographic maps}
 * is really difficult. As long as a parametrization from ℝ² to ℝ³ is known for a surface, a texture can be
 * {@link https://en.wikipedia.org/wiki/Georeferencing georeferenced}. This is the
 * case of the quadrics, and <i>Navigare</i> also supports cones and cylinders.</p>
 *
 * <p>Maps are transformations from {@link module:polyhedron.cartesian2Spherical 3D space}
 * to {@link module:polyhedron.spherical2Mercator 2D space}, and they can preserve areas
 * ({@link https://en.wikipedia.org/wiki/Equal-area_projection equal-area maps}) or angles
 * ({@link https://en.wikipedia.org/wiki/Conformal_map conformal maps}).
 * In terms of projection invariance, loxodromes appear as {@link https://grokipedia.com/page/loxodromic_navigation straight lines}
 * on conformal map projections only when meridians map to parallel straight lines with a uniform
 * angular reference across the chart, as in the
 * {@link https://ccv.eng.wayne.edu/reference/mercator-15dec2015.pdf#page=21 normal Mercator projection}.
 * Therefore, the success of the
 * {@link https://en.wikipedia.org/wiki/Mercator_projection Mercator projection}
 * lies in its ability to preserve angles, making it ideal for navigation
 * ({@link bearingAngle directions} on the map match the directions on the {@link https://geomag.nrcan.gc.ca/mag_fld/compass-en.php compass}).
 * However, it distorts areas,
 * especially near the poles, where landmasses appear {@link https://math.uit.no/ansatte/dennis/MoMS2017-Lec3.pdf much larger}
 * than they are in reality. Meridian and parallel {@link https://en.wikipedia.org/wiki/Scale_(map) scales}
 * are the same, meaning that distances along a parallel or meridian (in fact, in all directions) are equally stretched
 * by a factor of sec(φ) = 1/cos(φ), where φ ∈ [-85.051129°, 85.051129°] is its latitude.</p>
 *
 * <div style="display: flex; flex-wrap: wrap">
 *  <div style="width: 100%;  max-width: 200px; min-width: 0; margin-left: 50px; font-size: 105%; line-height: 1.2em;">
 *     <p>At latitude φ, horizontal distances on the chart are magnified by sec(φ) to make the meridians parallel.</p>
 *     So locally, the vertical distances should be magnified by sec(φ) also to make the projection angle-preserving.
 *  </div>
 *  <div style="height: 196px;">
 *    <a href="https://spivey.oriel.ox.ac.uk/corner/Thomas_Harriot_and_the_Mercator_Map"><img src="../images/Harriot2_sec3.png" height="196"></a>
 *  </div>
 *  <div style="height: 196px; margin-bottom: 40px;">
 *    <a href="../images/globe_lat_long.png"><img src="../images/globe_lat_long.png" height="196"></a>
 *  </div>
 * *  <div style="height: 196px; margin-bottom: 40px;">
 *    <a href="../images/Nautic_mile.png"><img src="../images/Nautic_mile.png" height="196"></a>
 *  </div>
 *
 *  <div style="height: 320px; margin-bottom: 80px;">
 *  <figure>
 *    <a href="../images/Meridional Parts.png"><img src="../images/Meridional Parts.png" height="160"></a>
 *    <a href="../images/Mercator_construction.png"><img src="../images/Mercator_construction.png" height="160"></a>
 *    <figcaption style="font-size: 200%; text-align: center;">{@link https://www.dco.uscg.mil/Portals/9/NMC/pdfs/examinations/bowditch_Vol_2_2019.pdf#page=125 Meridional Parts}</figcaption>
 *  </figure>
 *  </div>
 * </div>
 *
 * <ul>
 *  <li>R cos(φ) / R = δx / deq
 *  <li> &nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp; &nbsp; deq = δx / cos(φ) = δx sec(φ) </li>
 * <br>
 *  -------- {@link module:polyhedron.spherical2Mercator Mercator chart} --------
 *
 *  <p>A Mercator chart is a nautical map built using the
 *  Mercator projection, a cylindrical map projection designed
 *  so that straight lines on the chart correspond to courses
 *  of constant compass direction (loxodromes).</p>
 *
 *  <li> φ = latitude </li>
 *  <li> θ = longitude </li>
 *  <li> h(φ) = vertical scale</li>
 *  <li> R = radius of the sphere</li>
 *  <li style="list-style-type: none;"> &nbsp; </li>
 *  <li>(x,y) = M(R,θ,φ)
 *  <li style="list-style-type: none;"> &nbsp; </li>
 *  <li>h(φ) = dy/dφ = R sec(φ)</li>
 *  <li>x = R θ, -π ≤ θ ≤ π </li>
 *  <li>
 *    <span style="display: inline-flex;">
 *      y(φ) = R ∫ <span style="display: flex; align-items: center; flex-direction: column; font-size: 0.75rem;">
 *                <sup>φ</sup> <sub>0</sub>
 *              </span>sec(φ) dφ = R ln [tan (π/4 + φ/2)], -π/2 < φ < π/2
 *    </span>
 *  </li>
 *  <li>For a square Mercator chart, -π ≤ y ≤ π ⇒ φ ∈ [-85.051129°, 85.051129°]</li>
 *  <li>φ(y) = 2 tan<sup>-1</sup> (e<sup>y/R</sup>) - π/2, -π ≤ y ≤ π → -85.051129° ≤ φ ≤ 85.051129° </li>
 *  <br>
 *   -------- {@link meridionalParts Meridional Parts} --------
 *  <p>Meridional parts quantify vertical chart lengths by scaling them relative to
 *  horizontal minute units at the equator.</p>
 *  <li> R<sub>♁</sub> = {@link earthRadius radius of the earth}</li>
 *  <li> C<sub>♁</sub> = circumference of the earth</li>
 *  <li>1 {@link toNauticalMiles Nautical Mile} = one minute of longitude at the equator</li>
 *  <li>1 nm =  2 π R<sub>♁</sub> Km / 21600 = 40030 km / 360 / 60 = 1.8532407 km
 *  <li>1 nm in 1791 = 10⁶/(21600/4) = 1851.8518518 m (1852 m or 6076.12 ft)</li>
 *  <li>C<sub>♁</sub> = 21600 nm (C<sub>♁</sub>/2 = 10800 nm)</li>
 *  <li>R<sub>♁</sub> = 1 radian on earth ≈ (10800/π) nm</li>
 *  <li>{@link getAzimuthAndLoxodromeDistance MP} = (10800/π) * ln [tan (π/4 + φ/2)] minutes of arc length (not using the
 *      {@link https://www.youtube.com/watch?v=C43EqeXBxRs spheroid shape} of the earth)</li>
 *  <li>{@link meridionalParts MP} = {@link toDegrees}({@link toMercator}({@link toRadian}(φ))) * 60</li>
 *  <li>The {@link https://en.wikipedia.org/wiki/Knot_(unit) knot} is a
 *    unit of speed equal to one nautical mile per hour, exactly 1.852 km/h (1.15078 mph)</li>
 *  <li> Captains in the 1700s {@link https://www.kingmanyachtcenter.com/why-boaters-use-knots-instead-of-miles-per-hour/ tossed ropes}
 *    overboard with knots spaced out at 50 ft
 *    and used a sand glass that measured half of a minute to approximate the speed
 *    of a ship in nautical miles per hour</li>
 *  <li>50 ft / 0.5 min = 100 ft / 1 min × 1 nm / 6076 ft × 60 min / h = 0.9875 ≈ 1 nm / h </li>
 * <br>
 *  -------- {@link longitudeOnLoxodrome Loxodromes} --------
 *  <p>To trace a loxodrome on a Mercator chart, it is necessary
 *  to determine the longitude θ as a function of latitude φ and
 *  the bearing angle α.</p>
 *  <li> φ = latitude  </li>
 *  <li> θ = longitude </li>
 *  <li>α = {@link bearingAngle bearing angle} (CW in degrees from north)</li>
 *  <li>(θ<sub>0</sub>, φ<sub>0</sub>) = starting point</li>
 *  <li style="list-style-type: none;"> &nbsp; </li>
 *  <li>tan(90° - α) = cot(α) = 1/tan(α) = dx/dy </li>
 *  <li>dx = R cos(φ) dθ </li>
 *  <li>dy = R dφ</li>
 *  <li>tan(α) = dx/dy = cos(φ) dθ/dφ </li>
 *  <li>dθ/dφ  = tan(α) sec(φ) </li>
 *  <li><span style="display: inline-flex;">
 *     ∫ <span style="display: flex; align-items: center; flex-direction: column; font-size: 0.75rem;">
 *         <sup>φ</sup> <sub>φ<sub>0</sub></sub>
 *       </span> sec(φ)
 *   </span>
 *   dφ = 1/tan(α)
 *   <span style="display: inline-flex;">
 *     ∫ <span style="display: flex; align-items: center; flex-direction: column; font-size: 0.75rem;">
 *         <sup>θ</sup> <sub>θ<sub>0</sub></sub>
 *       </span> dθ
 *   </span>
 * ⇒ tan(α) ∫sec(φ) dφ = (θ - θ<sub>0</sub>)
 *  <li>(θ - θ<sub>0</sub>) =
 *   <span style="display: inline-flex;">
 *     ∫ <span style="display: flex; align-items: center; flex-direction: column; font-size: 0.75rem;">
 *         <sup>φ</sup> <sub>φ<sub>0</sub></sub>
 *       </span> tan(α) sec(φ) dφ
 *   </span>
 *  </li>
 *  <li>θ(φ) = θ<sub>0</sub> + tan(α) ln [tan (π/4 + φ/2) / tan (π/4 + φ<sub>0</sub>/2)] = θ<sub>0</sub> + tan(α) * {@link diffMercator}(φ, φ<sub>0</sub>)</li>
 *  <li>θ(φ) = {@link longitudeOnLoxodrome}(θ<sub>0</sub>, φ<sub>0</sub>, φ, α) </li>
 * </ul>
 *
 * <p>The {@link https://en.wikipedia.org/wiki/Web_Mercator_projection Web Mercator}
 * projection, on the other hand, is a variant of the Mercator projection, which is {@link https://en.wikipedia.org/wiki/Google_Maps widely}
 * used in {@link https://en.wikipedia.org/wiki/Web_mapping web mapping} applications.
 * It was designed to work well with the Web Mercator coordinate system,
 * which is based on the {@link https://en.wikipedia.org/wiki/World_Geodetic_System#WGS_84 WGS 84 datum}.
 *
 * The projection is neither strictly ellipsoidal nor strictly spherical,
 * and it uses spherical development of ellipsoidal coordinates.
 * The underlying geographic coordinates are defined using the
 * {@link https://gmd.copernicus.org/preprints/gmd-2016-253/gmd-2016-253-manuscript-version4.pdf WGS 84 ellipsoidal model}
 * of the Earth's surface but are projected as if
 * {@link https://alastaira.wordpress.com/2011/01/23/the-google-maps-bing-maps-spherical-mercator-projection/ defined on a sphere}.
 *
 * Misinterpreting Web Mercator for the standard Mercator during coordinate {@link northingDifference conversion} can lead to
 * {@link https://web.archive.org/web/20170329065451/https://earth-info.nga.mil/GandG/wgs84/web_mercator/index.html deviations}
 * as much as {@link https://www.sciencedirect.com/science/article/pii/S1195103624008553 43 km} on
 * the <a href="../images/Tromsø-chart.png">map</a>
 * (21 km on the <a href="../images/Tromsø-globe.png">ground</a>):
 * <ul style="list-style-type: none;">
 * <li> const [ndifT,gdifT] = {@link northingDifference}("Tromsø") // Norway </li>
 * <li> const [ndifM,gdifM] = {@link northingDifference}("Martinitoren") // Netherlands </li>
 * <li> &nbsp;
 * <li> ndifT: Northing difference (69.6517°): 40.11 km </li>
 * <li> gdifT: Ground difference (69° 39' 6'' N): 13.97 km </li>
 * <li> ndifM: Northing difference (53.2225°): 34.25 km </li>
 * <li> gdifM: Ground difference (53° 13' 21'' N): 20.53 km </li>
 * </ul>
 * Nonetheless, all formulae implemented in <i>Navigare</i> consider the globe as a perfect sphere.
 * The only exception are functions {@link calculateLoxodromeDistanceWGS84} and
 * {@link toMercator}.</p>
 *
 * <p><b style="font-size: 150%;">Historical Context</b></p>
 * <p>{@link https://en.wikipedia.org/wiki/Gerardus_Mercator Gerardus Mercator} was able to create
 * his world map projection in a
 * {@link https://personal.math.ubc.ca/~israel/m103/mercator/mercator.html time} (1569) when there was no
 * calculus (integrals, derivatives — {@link https://en.wikipedia.org/wiki/History_of_calculus Leibniz} in 1674
 * and {@link https://en.wikipedia.org/wiki/Isaac_Newton Isaac Newton} in 1666) or even logarithm tables
 * ({@link https://en.wikipedia.org/wiki/John_Napier John Napier}, 1614).
 *
 * This is an example of the need for calculus to solve a navigation technological issue
 * that had an enormous economic impact.</p>
 *
 * <p>The first application of calculus to solve
 * this map's meridional spacing was by English mathematician
 * {@link https://www.lindahall.org/about/news/scientist-of-the-day/edward-wright/ Edward Wright} in 1599.
 * Wright's {@link https://archive.org/details/bim_early-english-books-1475-1640_errors-in-navigation_wright-edward_1599/mode/1upin "Errors in Navigation"}
 * geometric proof conceptually utilized the integral of the
 * {@link https://liorsinai.github.io/mathematics/2020/08/27/secant-mercator.html secant function}.
 *
 * At the time, this closed-form solution was half-century away from being discovered.
 * The actual calculus formulation and logarithmic proofs for Mercator's scaling
 * only emerged in the mid-to-late 1600s, primarily through the works of
 * {@link https://en.wikipedia.org/wiki/James_Gregory_(mathematician) James Gregory} and
 * {@link https://en.wikipedia.org/wiki/Isaac_Barrow Isaac Barrow},
 * who provided in 1670 the first intelligible, closed-form mathematical proof for the integral of
 * the secant function, resolving the long-standing problem of the spacing of latitudes for the Mercator map
 * projection.</p>
 *
 * {@link https://www.esri.com/arcgis-blog/products/arcgis-pro/mapping/mercator-its-not-hip-to-be-square/ Mercator texture coordinates}
 * can be set in a {@link module:polyhedron.setMercatorCoordinates model} directly or in
 * the <a href="../../showCode.php?f=extras/LightingWithTexture">shader</a>
 * that samples texture coordinates for each pixel.
 *
 * Since a unit sphere fits in the WebGL {@link https://carmencincotti.com/2022-11-28/from-clip-space-to-ndc-space/ NDC space},
 * it is possible to go into each fragment from:
 * <ul>
 *   <li> cartesian → spherical (equirectangular) → Mercator </li>
 *   <li> (x, y, z) → (long, lat) → (x, y) </li>
 *   <li> sample texture at (x, y)</li>
 * </ul>
 *
 * The {@link https://en.wikipedia.org/wiki/Equirectangular_projection equirectangular projection},
 * also known as the equidistant cylindrical projection (e.g., plate carrée),
 * is a way of representing the Earth's surface on a flat plane, and
 * maps longitude and latitude lines into straight, evenly spaced lines,
 * essentially flattening the sphere into a rectangle.
 *
 * <p>Its meridian scale is 1 meaning that the distance along lines of longitude
 * remains the same across the map, while its parallel
 * {@link https://en.wikipedia.org/wiki/Scale_(map) scale} varies with latitude,
 * which means that the distance along lines of latitude is stretched by a factor of sec(φ).
 *
 * {@link https://en.wikipedia.org/wiki/Ptolemy Ptolemy} claims that
 * {@link https://en.wikipedia.org/wiki/Marinus_of_Tyre Marinus of Tyre}
 * invented the projection in the first century (AD 100).
 * The projection is neither equal area nor conformal.
 * In particular, the plate carrée (<em>flat square</em>) has become a standard for
 * {@link https://gisgeography.com/best-free-gis-data-sources-raster-vector/ global raster datasets}.
 *
 * <p>The plate carrée projection is a non-perspective cylindrical projection
 * (a special case of the equirectangular projection) that maps a sphere onto
 * a cylinder tangent to the equator, then unrolls that cylinder into a flat 2:1
 * rectangle of equally spaced squares. Unlike a perspective cylinder projection
 * (such as central cylindrical), it doesn't shoot rays from the Earth's center.
 * Instead, it copies latitude and longitude directly as linear coordinates. </p>
 *
 * Loxodromes are no longer straight lines on the equirectangular projection, but possess a sigmoid shape,
 * rendering them unusable for navigation purposes.</p>
 * <figure>
 *      <a href="../images/sigmoid.png"><img src="../images/sigmoid.png" height="256"></a>
 *      <figcaption style="font-size: 150%">Loxodrome (magenta) is a sigmoid (S-shaped curve) <br> in the equirectangular projection</figcaption>
 * </figure>
 *
 * <p><b style="font-size: 150%;">Hash Globe Interface</b></p>
 * <p>All projection types involve some kind of distortion, which is not a problem per se. The real problem is being
 * tricked by the shape of the chart. The Mercator projection, for instance, stretches land sizes near the poles while keeping
 * compass directions. {@link https://thetruesize.com/ Country size changes} is a problem
 * for {@link https://math.uit.no/ansatte/dennis/MoMS2017-Lec3.pdf school classrooms}
 * if students do not understand what causes it.
 * To circumvent the map distortion confusion, the flat chart should always be paired with a synced 3D globe.</p>
 *
 * The hash globe interface I propose to tackle this problem presents a 3D view of the globe all the time so the real sizes are easily seen.
 * Every time a user clicks on the chart, the globe rotates to make the corresponding point on the globe face the viewer. This is
 * accomplished by keeping a forward vector from the origin to the center of the projected sphere, which is the position of the Phong highlight.
 * The position vector from the origin to the clicked point is then just rotated to become the new {@link rotateModelTowardsCamera forward vector}.
 *
 * However, the north (Y-axis) also rotates, and the globe can be positioned in a non-conventional way, for example,
 * "{@link https://en.wikipedia.org/wiki/The_World_Turned_Upside_Down_(sculpture) upside-down.}"
 * A {@link setYUp second rotation} around the new forward vector can reset the north vector appropriately.
 * The whole process can be implemented with a few cross and dot product operations.
 *
 * <figure>
 *    <a href="../images/greenland-globe.png"><img src="../images/greenland-globe.png" height="196"></a>
 *    <a href="../images/greenland-chart.png"><img src="../images/greenland-chart.png" height="196"></a>
 *    <figcaption style="font-size: 150%;">Greenland real size and Mercator country size distortion</figcaption>
 *    <a href="../images/Tissot_Indicatrix-900x600.png"><img src="../images/Tissot_Indicatrix-900x600.png" height="196"></a>
 *    <a href="../images/Tissot_Indicatrix-1350x1350.png"><img src="../images/Tissot_Indicatrix-1350x1350.png" height="196"></a>
 *    <a href="../images/Tissot_Indicatrix-1350x675.png"><img src="../images/Tissot_Indicatrix-1350x675.png" height="196"></a>
 *    <figcaption style="font-size: 150%;">Tissot's Indicatrix circle size distortion</figcaption>
 * </figure>
 *
 * <p><b style="font-size: 150%;">Geometrical Models</b></p>
 * <p><u>As a final remark</u>, I thought it would be easier to deal with map images as textures, but I was mistaken. I tried, as long as I could,
 * not to rewrite third-party code. Unfortunately, this was impossible. The main issue was that the
 * {@link https://en.wikipedia.org/wiki/Prime_meridian prime meridian} is
 * at the center of a map image and not at its border, which corresponds to
 * its {@link https://en.wikipedia.org/wiki/180th_meridian antimeridian}. </p>
 *
 * <p>Initially, I used the {@link https://math.hws.edu/graphicsbook/demos/script/basic-object-models-IFS.js basic-object-models-IFS} package,
 * but the models had their z-axis pointing up as the {@link https://en.wikipedia.org/wiki/Zenith zenith},
 * and I wanted the y-axis to be the north pole (up).
 * Therefore, I switched to {@link getModelData Three.js}, and almost everything
 * worked just fine. Nonetheless, a sphere created by subdividing a {@link https://threejs.org/docs/#api/en/geometries/PolyhedronGeometry polyhedron}
 * had its {@link module:polyhedron.rotateUTexture texture coordinates} rotated by 180°
 * and a cylinder or cone by 90°. In fact, there is a poorly documented parameter,
 * {@link https://threejs.org/docs/#api/en/geometries/ConeGeometry thetaStart}, that <u>does fix</u> just that.</p>
 *
 * <p>Nevertheless, I decided to adapt the {@link https://math.hws.edu/graphicsbook/ hws} software
 * to my needs by introducing a global hook, {@link yNorth},
 * and {@link setNorth rotating} the models accordingly. Furthermore, I added the parameter <u>stacks</u> to {@link uvCone} and {@link uvCylinder},
 * to improve interpolation and fixed the number of triangles generated in uvCone. This way, the set of models in hws and
 * three.js became quite similar, although I kept the "<i>zig-zag</i>" mesh for cones and cylinders in hws
 * (I have no idea whether it provides any practical advantage).
 * A user can switch between hws and three.js models by pressing a single key (Alt, ❖ or ⌘) in the interface.</p>
 *
 * <p>There is a lot of redundancy in the form of {@link https://stackoverflow.com/questions/36179507/three-js-spherebuffergeometry-why-so-many-vertices vertex duplication}
 * in all of these models that precludes mipmapping artifacts.
 * The theoretical number of vertices, <mark>𝑣</mark>, for a {@link https://en.wikipedia.org/wiki/Manifold manifold model}
 * and the actual number of vertices (🔴) are {@link createModel displayed} in the interface.
 * The number of edges, <i>e</i>, is simply three times the number of triangles, <i>t</i>, divided by two.</p>
 *
 * For any triangulation of a {@link https://en.wikipedia.org/wiki/Surface_(topology) compact surface},
 * the <a href="https://link.springer.com/book/9780387902715">following holds</a>
 * ({@link https://www.math.uchicago.edu/~may/263/MasseyCh1.pdf#page=32 page 31},
 * <a href="/roma/books/Math/W. S. Massey - Algebraic Topology: An Introduction.pdf#page=52">page 34</a>):
 * <ul>
 * <li><i>2e = 3t</i>,</li>
 * <li><i>e = 3(<mark>𝑣</mark> - <a href="../doc/Eulers_Map_Theorem.pdf">χ</a>), χ(S²)=2</i>,</li>
 * <li>𝑣 &ge; 1/2 (7 + √(49 - 24χ)).</li>
 * </ul>
 *
 * <p>As a proof of concept, I implemented a {@link uvSphereND sphere} model without any vertex duplication.
 * Besides being much harder to code, its last slice (e.g., slices = 48) goes from 6.152285613280011 (2π/48 * 47) to 0.0
 * and not 2π (if there was an extra duplicate vertex), which generates texture coordinates
 * going from 0.9791666666666666 (47/48) to 0.0 and not 1.0.
 * Although this discontinuity is what causes the mipmapping artifacts, it has nothing to do with the topology of the model
 * but how mipmapping is {@link https://developer.nvidia.com/gpugems/gpugems2/part-iii-high-quality-rendering/chapter-28-mipmap-level-measurement implemented} on the GPU.
 *
 * However, since an entire line is mapped onto the vertex at the north or south pole,
 * and a vertex can have only one pair of texture coordinates (u,v),
 * no matter what value we use for the "u" coordinate (e.g., 0 or 0.5),
 * the interpolation will produce an awkward swirl effect at the poles.</p>
 *
 * Of course, these are just {@link https://en.wikipedia.org/wiki/Polygon_mesh polygon meshes} suitable for visualization
 * and not valid topological {@link https://en.wikipedia.org/wiki/Boundary_representation B-rep}
 * models that enforce the {@link https://www.britannica.com/science/Euler-characteristic Euler characteristic}
 * by using the {@link https://people.computing.clemson.edu/~dhouse/courses/405/papers/p589-baumgart.pdf winged-edge},
 * {@link https://dl.acm.org/doi/pdf/10.1145/282918.282923 quad-edge},
 * or <a href="../doc/TeseKevinWeiler.pdf">radial-edge</a> data structures required in
 * {@link https://www.sciencedirect.com/science/article/abs/pii/S0010448596000668?via%3Dihub solid modeling}.
 *
 * <p><b style="font-size: 150%;">Around The World in <a href="../images/Brazil.mp4"> 618 historical figures</a>.</b></p>
 * <p>When a child has to study history, he/she is generally not able to visualize the actual location of an event.
 * For instance, where were the locations of Thrace, Anatolia, Troy, the Parthian Empire, the Inca Empire, and Rapa Nui?</p>
 *
 * <p>Therefore, it is important to present in a graphical way, the connection between historical events in time and space,
 * and <i>Navigare</i> is an adequate application for accomplishing this goal. However, how <i>Navigare</i> is implemented is not the main point.
 * For not using any npm packages or bundlers, <i>Navigare</i> sticks only with HTML, CSS, JavaScript,
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API WebGL}
 * and geometrical models from two {@link https://threejs.org/ packages}.</p>
 *
 * <p>The concepts applied in the implementation rely on {@link https://hefferon.net/linearalgebra/ Linear Algebra}
 * for spatial transformations,
 * {@link https://math.hws.edu/graphicsbook/ Computer Graphics}
 * for rendering theory and pipelines, and {@link https://en.wikipedia.org/wiki/Web_development Web Development} frameworks to display and
 * run the interactive visual content in a browser.
 * However, Computer Graphics has become a commodity, much like database management;
 * everyone utilizes it, yet very few people are interested in understanding the underlying mechanics.
 * This trend poses a challenge for educators, as it becomes increasingly important to
 * inspire curiosity and a deeper appreciation for the artistic and technical aspects of graphics programming.
 * By focusing on foundational principles, we encourage students to explore beyond the surface and engage
 * with the creative possibilities that computer graphics offers.</p>
 *
 * <p>
 * The advantages of using WebGL for graphics programming are numerous, including greater flexibility in building
 * interfaces. Nonetheless, Navigare has evaluated alternative
 * libraries and frameworks that could enhance the user experience and streamline development.
 *
 * Ultimately, the goal is to create an environment where students feel empowered to experiment and innovate,
 * pushing the boundaries of what they can achieve in graphics programming.</p>
 *
 * Although everything could have been implemented using a package such as three.js only,
 * {@link https://threejs.org/docs/#OrbitControls OrbitControls}
 * does not provide the flexibility needed to build the interface.
 *
 * <p><i>Navigare</i> used no AI and each event was researched about its history
 * for dating the occurrences associated with a site.
 * All sites are hold in a JSON file called “<a href="/cwdc/13-webgl/extras/locations.json">locations.json</a>”
 * and it is possible to cycle through the historical figures by country when
 * choosing a {@link https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 two letter}
 * ISO <a href="../images/world-map-codes.png">country code</a> in the interface.
 * For example, selecting "BR" will display all the figures from
 * <a href="https://www.instagram.com/reel/DRZoIE-D2ke/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">Brazil</a>,
 * while "CA" will show those from Canada and "US" from the
 * <A href="https://www.instagram.com/reel/DRHM2NHj7O_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">United States of America</a>.
 *
 * The sorting of dates uses the day, month and year of the last date of the last entry
 * in the <a href="/cwdc/13-webgl/extras/locations.json">remarkable list</a> field
 * and BC (Before Christ) dates are sorted as negative years.</p>
 *
 * E.g., "Battle of Britain, 10 July 1940 - 31 October 1940" is sorted using "10 July 1940".
 * <pre>
 *    "Moffat": {
 *        "country": "⚔ Scotland (United Kingdom)",
 *        "remarkable": [
 *            "Hugh Dowding (Air Chief Marshal), 1882-1970",
 *            "Battle of Britain, 10 July 1940 - 31 October 1940"
 *        ],
 *        "latitude": 55.333814,
 *        "longitude": -3.444884
 *    },
 *    "Paris Meridian": {
 *        "country": "🔬 France",
 *        "remarkable": [
 *            "Paris Observatory, 1667-1671",
 *            "Meridian line running through the Paris Observatory, 21 June 1667",
 *            "César-François Cassini de Thury (cartographer), 1714-1784",
 *            "First Director of the Observatory, 12 November 1771",
 *            "Pierre Méchain (astronomer), 1744-1804",
 *            "Jean-Baptiste Delambre (astronomer), 1749-1822",
 *            "Surveyed the arc length Dunkirk-Barcelona, June 1792 - November 1798",
 *            "Church of Saint-Éloi - Montjuïc Castle (1,075.6 km)",
 *            "Distance from the North Pole to the Equator through Paris",
 *            "1 Quadrant = 5,130,740 toises",
 *            "1 m = 5,130,740 / 10⁶ = 0.513074 (1 toise = 1.949 m)",
 *            "Platinum standard meter bar, 22 June 1799"
 *        ],
 *        "latitude": 48.8051,
 *        "longitude": 2.337229
 *    },
 *    "San Francisco": {
 *        "country": "⚔ California (United States)",
 *        "remarkable": [
 *            "Golden Gate Bridge (1.6 km), 5 January 1933 - 27 May 1937",
 *            "William Halsey Jr. (Fleet Admiral), 1882-1959",
 *            "Doolittle Raid departure, 2 April 1942"
 *        ],
 *        "latitude": 37.77493,
 *        "longitude": -122.41942
 *    },
 * </pre>
 * <p>Dates should be preceded by a comma in the remarkable list
 * field to be considered for sorting.</p>
 *
 * E.g., the following dates are sorted as shown in the right column:
 * <pre>
 *  , 324                               (1 0 324)
 *  , 657 BC                            (1 0 -657)
 *  , 330-1453                          (1 0 330)
 *  , 10 July 1940 - 31 October 1940    (10 6 1940)
 *  , 2 April 1942                      (2 3 1942)
 * </pre>
 * </p>
 *
 * <b>Note:</b>
 * <div style="display: flex; flex-wrap: wrap">
 * <div style="width: 100%;  max-width: 400px; min-width: 0; margin-left: 50px; font-size: 105%; line-height: 1.5em;">
 * <ul>
 * <li>☠ means <i><a href="../images/Caribbean.mp4">Caribbean</a></i>,</li>
 * <li>🐇 means <i><a href="../images/Bunny.mp4">Bad Bunny</a></i>,</li>
 * <li>⚔ (WW) means <i><a href="../images/WWII.mp4">World War II</a></i>,</li>
 * <li>✝ means <i><a href="../images/Crusades.mp4">Crusade</a></i>,</li>
 * <li>☢ means <i><a href="../images/radiation.mp4">Radiation</a></i>,</li>
 * <li>🧪 means <i><a href="../images/labs.mp4">Laboratory</a></i>,</li>
 * <li>🏆 means <i><a href="../images/nobel.mp4">Nobel Prize</a></i>,</li>
 * <li>🔬 means <i><a href="../images/science.mp4">Science</a></i>,</li>
 * <li>⛵ means <i><a href="../images/aod.mp4">Age of Discovery</a></i>,</li>
 * <li>⚓ means <i><a href="../images/Columbus.mp4">Columbus's voyages</a></i>,</li>
 * <li>🎶 means <i><a href="../images/Music.mp4">Music</a></i>,</li>
 * <li>🔎 means <i><a href="../images/search.mp4">Search</a></i>,</li>
 * <li>BC means <i><a href="https://www.instagram.com/reel/DRHRmcOD_KR/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">Before Christ</a></i> and</li>
 * <li>AD means <i><a href="https://en.wikipedia.org/wiki/Anno_Domini">Anno Domini</a></i>.</li>
 * </ul>
 * </div>
 * <div style="height: 256px; margin-bottom: 80px;">
 * <figure>
 *    <a href="../images/Vancouver-Fredericton.png"><img src="../images/Vancouver-Fredericton.png" height="256"></a>
 *    <figcaption style="font-size: 150%;">Vancouver to Fredericton</figcaption>
 * </figure>
 * </div>
 * </div>
 *
 * <p><b style="font-size: 150%;">Picking Locations</b></p>
 *
 * <i>Navigare</i> displays the
 * <a href="/cwdc/13-webgl/extras/locations.json">location</a>
 * of a {@link gpsCoordinates city}
 * as the intersection of its line of latitude (parallel) and line of longitude (meridian).
 * <p>When a user picks a point in the chart map, using the mouse or any pointer device,
 * <i>Navigare</i> displays its location
 * on the chart map and on the globe by executing the following steps:<p>
 * <ol>
 *   <li>Convert the screen coordinates of the mouse pointer into texture coordinates (u, v), then
 *      into {@link spherical2gcs GCS} coordinates (longitude, latitude) using the {@link currentLocation}, and
 *      optionally {@link module:polyhedron.spherical2Mercator transforming} them to Mercator coordinates.</li>
 *   <li>Draw meridian and parallel lines: use the {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/lineTo lineTo()} from
 *       HTML5 by placing an element &lt;canvas&gt; on top of the element &ltimg&gt.</li>
 *   <ul>
 *    <li>This is simple to accomplish by {@link https://stackoverflow.com/questions/14824747/overlay-html5-canvas-over-image nesting}
 *       the &lt;canvas&gt; element with {@link https://developer.mozilla.org/en-US/docs/Web/CSS/position position}
 *       absolute in a &lt;div&gt; element with position relative and the {@link newTexture same size} as the image element.</li>
 *    <li>The &lt;canvas&gt; element should have a higher {@link https://developer.mozilla.org/en-US/docs/Web/CSS/z-index z-index}
 *       than the image element and ignore
 *       {@link https://developer.mozilla.org/en-US/docs/Web/CSS/pointer-events pointer events}.</li>
 *    </ul>
 *    <li>Define a {@link event:pointerdown-textimg pointerdown} event handler to set
 *        the {@link currentLocation} as the {@link gpsCoordinates} "Unknown" and draw the lines
 *        by calling {@link drawLinesOnImage} in {@link draw}.</li>
 * </ol>
 *
 * When a user picks a point directly onto the globe's surface, it is necessary to implement a 3D pick in this case
 * by casting a ray, {@link unproject unprojecting} it, and finding its closest
 * (first) intersection (relative to the viewer) with the polygonal surface of the model:
 * <ol>
 *  <li>Shoot the ray from the mouse position and {@link pixelRayIntersection intersect}
 *      it against the surface of an implicit sphere
 *      by {@link lineSphereIntersection solving} a {@link https://en.wikipedia.org/wiki/Line–sphere_intersection second-degree equation}.</li>
 *  <ul>
 *  <li>Alternatively, intersect the ray against each face of the polygonal surface by testing if the ray intersects the plane
 *      of a face and then checking if the intersection point is
 *      <a href="../doc/g5073.pdf">inside</a> the corresponding triangle.</li>
 *  </ul>
 *  <li>Select a position on the globe by {@link event:pointerdown-theCanvas clicking} or pointing directly in the WebGL canvas.</li>
 *  <li>Display the {@link GCS} coordinates of the pointer: If the globe is spinning, keep track of the
 *     {@link cursorPosition cursor position}
 *     and then shoot a ray through this position to find its {@link pixelRayIntersection intersection} on the globe.</li>
 *  <li>Use the Phong {@link phongHighlight highlight} position on the globe as a cursor for {@link isTouchDevice touch devices},
 *     since they do not have a cursor position:
 *      Get its initial position in world coordinates
 *      (0, 0, 1)—or in {@link GCS} coordinates (-90°, 0°)—and transforms it into {@link gcs2Screen screen coordinates}.</li>
 * <li>
 *      Exhibit the current location name in 3D: {@link project Transform} its
 *      {@link https://www.ibm.com/docs/en/informix-servers/12.10.0?topic=data-geographic-coordinate-system GCS} coordinates
 *      into {@link https://olegvaraksin.medium.com/convert-world-to-screen-coordinates-and-vice-versa-in-webgl-c1d3f2868086 screen coordinates}
 *      (pixels) and use the {@link https://developer.mozilla.org/en-US/docs/Web/CSS/position position}
 *      HTML properties "top" and "left" of the WebGL {@link canvas &lt;canvas&gt;} element (plus a
 *      {@link https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tooltip_role tooltip} element) to display the text.
 * </li>
 * </ol>
 *
 * <p><b style="font-size: 150%;">Homework</b></p>
 *
 * <ol>
 * <li>
 * To determine a {@link https://historicengland.org.uk/listing/what-is-designation/heritage-highlights/sinking-of-ship-lead-to-invention-of-marine-chronometer/ ship's latitude}
 * at sea without a {@link https://en.wikipedia.org/wiki/Global_Positioning_System GPS},
 * it is necessary to have a {@link https://www.youtube.com/watch?v=00ZEIZsl5xk sextant}.
 * What is necessary to get the {@link https://www.bbc.com/travel/article/20210729-the-british-shipwreck-that-changed-the-world ship's longitude}?
 * What calculation should be done (it is simpler than you might think)?
 * </li>
 * <li>
 * What does the obliquity of the earth have to do with the {@link https://en.wikipedia.org/wiki/Timeline_of_glaciation glacial} periods?
 * </li>
 * <li>
 * The {@link https://www.youtube.com/watch?v=r4H7H0km02Q minimum distance}
 * between two points on a sphere is along the {@link pointsOnGreatCircle minor arc}
 * of a {@link https://en.wikipedia.org/wiki/Great-circle_distance great circle}
 * or formally a {@link https://faculty.sites.iastate.edu/jia/files/inline-files/geodesics.pdf geodesics}.
 * However, although this is the route airplanes follow for saving fuel,
 * {@link https://map.openseamap.org/ sailboats and ships} usually follow a {@link
 * https://en.wikipedia.org/wiki/Rhumb_line rhumb line} (loxodrome).
 * <a href="../images/Cape Horn-Cape Good Hope.png">Why is that</a>?
 * </li>
 * <li>
 * Implement {@link module:polyhedron.cylindrical2Cartesian cylindrical coordinates},
 * {@link lineCylinderIntersection line-cylinder intersection} and
 * {@link linePlaneIntersection line-plane intersection}
 * to project maps and locations onto cylinders appropriately.
 * </li>
 * <li>
 * Implement {@link module:polyhedron.conical2Cartesian conical coordinates},
 * {@link lineConeIntersection line-cone intersection} and
 * {@link linePlaneIntersection line-plane intersection}
 * to project maps and locations onto cones appropriately.
 * </li>
 * </ol>
 *
 * <p><b style="font-size: 150%;">Conclusions</b></p>
 * Since {@link https://math.uit.no/ansatte/dennis/MoMS2017-Lec3.pdf elementary school},
 * people learn Geography through planar maps.
 * Nonetheless, the earth is an oblate spheroid, and shortest distances are geodesics and not
 * straight lines on a piece of paper. Therefore, it is important to realize the difference between
 * {@link https://en.wikipedia.org/wiki/Great-circle_distance distance measurements}
 * on the plane and on a sphere.</p>
 *
 * <p>Navigare is designed to serve as a Geomatics (geoespacial sciences) and mapping tool.
 * It allows users to visualize
 * complex cartographic and mathematical concepts directly
 * on a digital platform. Its main contribution is a user-
 * friendly interface, which presents a three-dimensional view
 * of the Earth synchronized with a 2D-chart to enhance
 * the perception of the spherical shape of our planet. For
 * example, when a user selects a location on the 2D chart,
 * the corresponding point on the 3D globe rotates into view,
 * allowing users to immediately grasp the spatial relationship
 * and real-world positioning of the selected location.</p>
 *
 * Furthermore, we discussed
 * the effect of projections in shape distortion and the
 * need of mathematical integration for the development of the
 * {@link https://ccv.eng.wayne.edu/reference/mercator-15dec2015.pdf#page=35 Mercator projection}
 * and its importance for navigation in the past.
 * The ability of associating historical events with their geographical locations
 * sorted by dates
 * is a powerful mechanism for learning and understanding history in a more engaging and interactive way.
 * <p>The code is open source
 * and hopefully it will be useful for teachers and students alike to enhance their
 * {@link https://portal.geoacademy.eu/courses/part-3-map-literacy/ map literacy}.
 * <i>Navigare</i> was implemented in a peculiar
 * way, which took advantage of JavaScript's dynamic typing and
 * the flexibility of WebGL to create an interactive and engaging learning experience.
 * The interface runs on any modern web browser,
 * and it is responsive to different screen sizes and resolutions thus
 * allowing users to access the application from various devices,
 * including tablets and smartphones. In certain cases this may be the only way
 * to access the application, and it is important to make it as accessible as possible.
 *
 * </p>
 *
 * {@link https://www.youtube.com/watch?v=Otm4RusESNU And that's all I had to say about that.}
 *
 * @author {@link https://krotalias.github.io Paulo R. Cavalcanti}
 * @author {@link https://www.artstation.com/flavulous Flavia R. Cavalcanti}
 * @license Licensed under the {@link https://www.gnu.org/licenses/lgpl-3.0.en.html LGPLv3}.
 * @copyright © 2024-2026 Paulo R Cavalcanti.
 * @since 30/01/2016
 * @see <a href="/cwdc/13-webgl/extras/LightingWithTextureF.html">link</a> - Texture coordinates sampled at each pixel in the {@link https://raw.githubusercontent.com/krotalias/cwdc/main/13-webgl/extras/LightingWithTextureF.html fragment shader}
 * @see <a href="/cwdc/13-webgl/extras/LightingWithTextureV.html">link2</a> - Texture coordinates sampled at each vertex in the {@link https://raw.githubusercontent.com/krotalias/cwdc/main/13-webgl/extras/LightingWithTextureV.html vertex shader}
 * @see <a href="/cwdc/13-webgl/extras/LightingWithTextureFlex.css">css</a> - CSS file for the interface
 * @see <a href="/cwdc/13-webgl/extras/LightingWithTexture.js">source</a>
 * @see <a href="/cwdc/13-webgl/extras/textures">textures</a>
 * @see <a href="https://math.rice.edu/~polking/cartography/cart.pdf">Mapping the Sphere<a/>
 * @see <a href="../doc/Apostol - A Fresh Look at the Method of Archimedes.pdf">A Fresh Look at the Method of Archimedes</a>
 * @see <a href="https://djalil.chafai.net/blog/wp-content/uploads/2011/11/Letac-From-Archimedes-to-Statistics-The-area-of-the-sphere.pdf">From Archimedes to statistics: the area of the sphere</a>
 * @see <a href="https://cuhkmath.wordpress.com/2018/01/05/archimedes-and-the-area-of-sphere/">Archimedes and the area of sphere</a>
 * @see <a href="https://arxiv.org/pdf/1905.11214">On some information geometric structures concerning Mercator projections</a>
 * @see <a href="https://www.ind.ku.dk/publikationer/studenterserien/studenterserien-publikationer/128-josefine-zwisler/128_J.Zwisler.pdf">The Mathematics of Map Projections</a>
 * @see <a href="https://liorsinai.github.io/mathematics/2020/08/27/secant-mercator.html">100 years to solve an integral</a>
 * @see <a href="https://link.springer.com/article/10.1007/s42489-022-00115-5">Mercator's Geometric Method in the Construction of His Projection from 1569</a>
 * @see <a href="https://arxiv.org/html/2611.16810v1#S3.F4">Classification and Geometry of Loxodromic Curves</a>
 * @see <a href="https://kartoweb.itc.nl/geometrics/Map projections/mappro.html">Map projections</a>
 * @see {@link https://paulbourke.net/dome/distortion/ "Distortion", the incorrect and correct usage of the word}
 * @see {@link https://ccv.eng.wayne.edu/reference/mercator-15dec2015.pdf#page=35 The Mercator Projections}
 * @see {@link https://personal.math.ubc.ca/~israel/m103/mercator/mercator.html The Mercator Projection from a Historic Point of View}
 * @see {@link https://spivey.oriel.ox.ac.uk/corner/Thomas_Harriot_and_the_Mercator_Map Thomas Harriot and the Mercator Map}
 * @see {@link https://www.sco.wisc.edu/2022/01/21/how-big-is-a-degree/ How Big is a Degree?}
 * @see {@link https://bestcase.wordpress.com/2014/05/18/the-mercator-saga-part-1/ The Mercator Saga (part 1)}
 * @see {@link https://grokipedia.com/page/loxodromic_navigation Loxodromic navigation}
 * @see <a href="https://globe-3d-2m2vlb3ft.now.sh">Globe 3D</a>
 * @see <a href="https://en.wikipedia.org/wiki/Earth's_circumference">Earth's circumference</a>
 * @see {@link https://www.thetruesize.com/ The True Size of ...}
 * @see {@link https://truesizeofcountries.com/ The True Size of Countries}
 * @see {@link https://github.com/wbkd/leaflet-truesize leaflet-truesize plugin}
 * @see {@link https://en.wikipedia.org/wiki/Sextant Navigational Sextant}
 * @see {@link https://www.youtube.com/c/CasualNavigationAcademy CasualNavigationAcademy}
 * @see {@link https://www.youtube.com/watch?v=kkAhhgboukc Why Ships and Planes Use 'Knots' Instead of Miles per Hour}
 * @see {@link https://www.dco.uscg.mil/Portals/9/NMC/pdfs/examinations/bowditch_Vol_2_2019.pdf American Practical Navigator}
 * @see <iframe title="Mercator World Map" style="width: 970px; height: 600px; transform-origin: 70px 80px; transform: scale(0.45);" src="/cwdc/13-webgl/extras/LightingWithTexture2.html"></iframe>
 * @see <iframe title="Equirectangular World Map" style="position: relative; top: -280px; margin-bottom: -600px; width: 970px; height: 600px; transform-origin: 70px 0px; transform: scale(0.45);" src="/cwdc/13-webgl/extras/LightingWithTexture.html"></iframe>
 * @see <figure>
 *      <a href="../images/teapot.png">
 *      <img src="../images/teapot.png" height="310" title="Utah teapot"></a>
 *      <a href="../textures/pattern/check1024border.png">
 *      <img src="../textures/pattern/check1024border.png" title="1024x1024 checkboard texture" height="310"></a>
 *      <a href="../images/sphere2.png">
 *      <img src="../images/sphere2.png" height="309" title="Sphere"></a>
 *      <a href="../textures/pattern/uv_grid_opengl.jpg">
 *      <img src="../textures/pattern/uv_grid_opengl.jpg" title="1024x1024 grid texture" height="310"></a>
 *      <figcaption style="font-size: 200%">{@link cartesian2Spherical North Pole (y-axis)}</figcaption>
 *      </figure>
 * @see <figure>
 *      <a href="https://evl.uic.edu/pape/data/Earth/2048/BigEarth.jpg">
 *      <img src="../textures/maps/BigEarth.jpg" height="340" title="earth from nasa"></a>
 *      <img src="../images/spherical-projection.png" height="340" title="spherical projection">
 *      <figcaption style="font-size: 150%">
 *      <a href="https://en.wikipedia.org/wiki/Equirectangular_projection">Equirectangular projection (plate carrée): <br>
 *      x = R θ, y = R φ <br> φ ∈ [0, π], θ ∈ [0, 2π) <br>
 *      (x,y) ∈ R[0, 2π] x R[0, π], aspect 2:1 </a>
 *      </figcaption>
 *      </figure>
 * @see <figure>
 *      <a href="https://en.wikipedia.org/wiki/File:Lambert_cylindrical_equal-area_projection_SW.jpg">
 *      <img src="../images/Lambert_cylindrical_equal-area_projection_SW.jpg" height="166" title="earth from nasa"></a>
 *      <a href="https://www.brainkart.com/article/Cylindrical-Equal-Area-Projection---Lambert---s-Cylindrical-Equal-area-projection_41153/">
 *      <img src="../images/qdxQiE5.jpg" height="200" title="earth from nasa"></a>
 *      <figcaption style="font-size: 150%">
 *      <a href="https://en.wikipedia.org/wiki/Lambert_cylindrical_equal-area_projection">Lambert Cylindrical Equal-Area projection:  <br>
 *      x = R θ, y(φ) = R sin(φ) <br> φ ∈ [-π/2, π/2], θ ∈ [-π, π], <br>
 *      (x,y) ∈ R[-π, π] x R[-1, 1], aspect π :1 </a>
 *      </figcaption>
 *      </figure>
 * @see <figure>
 *      <a href="https://en.wikipedia.org/wiki/Mercator_projection#/media/File:Mercator_projection_Square.JPG">
 *      <img src="../images/world-map-Mercator.jpg" height="340" title="mercator world map"></a>
 *      <a href="https://math.stackexchange.com/questions/42838/mercator-versus-cylindrical-projections">
 *      <img src="../images/merc-proj.png" height="340" title="mercator projection"></a>
 *      <br>
 *      <a href="https://www.merkator.com/nl/wp-content/uploads/2025/09/Scherm%C2%ADafbeelding-2025-09-04-om-09.23.33.jpg">
 *      <img src="../images/mercator-projection-world-map-political.png" height="340" title="mercator world map"></a>
 *      <figcaption style="font-size: 150%">
 *      <a href="https://www.britannica.com/science/Mercator-projection">Mercator Projection: <br>
 *      x = R θ, y(φ) = R ln [tan (π/4 + φ/2)] <br> φ ∈ [-85.0511°, 85.0511°], θ ∈ [-180°, 180°] <br>
 *      (x,y) ∈ R[-π, π] x R[-π, π], aspect 1:1</a>
 *      </figcaption>
 *      </figure>
 * @see <figure>
 *      <a href="https://en.wikipedia.org/wiki/File:Central_cylindric_projection_square.JPG"><img src="../images/Central_cylindric_projection_square.jpg" height="340" title="Spherical Mercator projection"></a>
 *      <a href="https://blog.studioblueplanet.net/archives/972"><img src="../images/central-cylindrical-projection.png" height="340" title="mercator projection"></a>
 *      <br>
 *      <a href="../images/sphericalmercator.png"><img src="../images/sphericalmercator.png" height="340" title="Spherical Mercator projection"></a>
 *      <a href="https://commons.wikimedia.org/wiki/File:Trigonometry.svg"><img src="../images/Trigonometry.png" height="340" title="Spherical Mercator projection"></a>
 *      <figcaption style="font-size: 150%">
 *      <a href="https://en.wikipedia.org/wiki/Central_cylindrical_projection">Central Cylindrical Projection: <br>
 *      x = R θ , y(φ) = R tan(φ) <br>
 *      φ ∈ [-72.3432°, 72.3432°], θ ∈ [-180°, 180°] <br>
 *      (x,y) ∈ R[-π, π] x R[-π, π], aspect 1:1</a> <br>
 *      <a href="https://www.youtube.com/watch?v=kIID5FDi2JQ&pp=0gcJCdgAo7VqN5tD">(Mercator is not a cylindrical <u>radial</u> projection)</a>
 *      </figcaption>
 *      </figure>
 * @see <figure>
 *      <a href="https://personal.math.ubc.ca/~israel/m103/mercator/mercator.html">
 *      <img src="../images/twoproj.gif" title="mercator projection"></a>
 *      <figcaption style="font-size: 200%">
 *      <a href="https://www.youtube.com/watch?v=CPQZ7NcQ6YQ">Wrong (left) x Correct (right)</a>
 *      </figcaption>
 *      </figure>
 * @see <figure>
 *      <img src="../images/country-sizes.png" height="512" width="694" title="mercator world map">
 *      <figcaption style="font-size: 200%">
 *      <a href="https://engaging-data.com/country-sizes-mercator/">Real Country Sizes Shown on Mercator Projection</a>
 *      </figcaption>
 *      </figure>
 * @see <figure>
 *      <img src="../images/Amsterdan-HongKong.png" height="340" title="rhumb line">
 *      <img src="../images/Amsterdan-HongKong-map.png" height="340" title="rhumb line map">
 *      <img src="../images/Amsterdan-HongKong-cylinder.png" height="340" title="rhumb line cylinder">
 *      <figcaption style="font-size: 200%">
 *      <a href="https://gisgeography.com/great-circle-geodesic-line-shortest-flight-path/">Rhumb Line (magenta) and Great Circle (cyan) <br> Amsterdan - Hong Kong (9281 km, 109.55°)</a>
 *      </figcaption>
 *      </figure>
 * @see  <figure>
 *      <img src="../images/sphere-earth.png" height="340" title="equirectangular projection">
 *      <img src="../images/teapot-earth.png" height="340" title="sphere projected onto a teapot">
 *      <figcaption style="font-size: 200%"><a href="https://people.computing.clemson.edu/~dhouse/courses/405/notes/texture-maps.pdf">Spherical (Equirectangular) Projection</a></figcaption>
 *      </figure>
 * @see <figure>
 *      <img src="../images/aliasing-no-correction.png" height="340" title="spherical mapping discontinuity">
 *      <img src="../images/GB.png" height="340" title="GhostBusters Seam">
 *      <figcaption style="font-size: 200%">{@link module:polyhedron.Polyhedron#tetrahedron Subdivision Sphere} Seam -
 *        <a href="https://vcg.isti.cnr.it/Publications/2012/Tar12/jgt_tarini.pdf">Mipmapping Artifact</a></figcaption>
 *      </figure>
 * @see <figure>
 *      <img src="../images/north-pole-seam.png" height="340" title="world-map-mercator.jpg">
 *      <img src="../images/north-pole-seam2.png" height="340" title="uv_grig512.jpg">
 *      <figcaption style="font-size: 200%">{@link uvSphereND Sphere No Duplication} Seam -
 *        <a href="https://math.hws.edu/graphicsbook/c6/s4.html">north and south pole swirling</a></figcaption>
 *      </figure>
 * @see <figure>
 *      <img src="../images/sphere.png" height="340" title="texture in fragment shader">
 *      <img src="../images/anti-aliasing.png" height="340" title="sampling by pixel"><br>
 *      <img src="../images/Gordon_River.png" height="340" title="Gordon River">
 *      <img src="../images/Milla.png" height="340" title="Milla Jovovich">
 *      <figcaption style="font-size: 200%">{@link https://learnopengl.com/Getting-started/Textures Texture Sampled} in
 *        <a href="/cwdc/13-webgl/showCode.php?f=extras/LightingWithTexture">Fragment Shader</a></figcaption>
 *      <figure>
 */

"use strict";

// import * as THREE from "three";
// import { TeapotGeometry } from "TeapotGeometry";
import * as THREE from "/cwdc/13-webgl/lib/three.module.js";
import { TeapotGeometry } from "/cwdc/13-webgl/lib/TeapotGeometry.js";
import {
  nsegments,
  limit,
  pointsOnParallel,
  pointsOnMeridian,
  setMercatorCoordinates,
  rotateUTexture,
  Polyhedron,
  mercator2Spherical,
  spherical2Mercator,
  cartesian2Spherical,
  spherical2Cartesian,
  cylindrical2Cartesian,
  cartesian2Cylindrical,
  conical2Cartesian,
  cartesian2Conical,
} from "/cwdc/13-webgl/lib/polyhedron.js";
import {
  vec2,
  vec3,
  vec4,
  mat3,
  mat4,
  glMatrix,
} from "/cwdc/13-webgl/lib/gl-matrix/dist/esm/index.js";

/**
 * 4x4 Matrix
 * @type {glMatrix.mat4}
 * @name mat4
 * @see {@link https://glmatrix.net/docs/module-mat4.html glMatrix.mat4}
 */

/**
 * 3x3 Matrix
 * @type {glMatrix.mat3}
 * @name mat3
 * @see {@link https://glmatrix.net/docs/module-mat3.html glMatrix.mat3}
 */

/**
 * gl-matrix {@link https://glmatrix.net/docs/module-vec2.html 2 Dimensional Vector}.
 * @name vec2
 * @type {glMatrix.vec2}
 */

/**
 * gl-matrix {@link https://glmatrix.net/docs/module-vec3.html 3 Dimensional Vector}.
 * @name vec3
 * @type {glMatrix.vec3}
 */

/**
 * gl-matrix {@link https://glmatrix.net/docs/module-vec4.html 4 Dimensional Vector}.
 * @name vec4
 * @type {glMatrix.vec4}
 */

/**
 * Test for mobile devices.
 * @type {Boolean}
 */
const mobile =
  Math.min(window.screen.width, window.screen.height) < 768 ||
  navigator.userAge;

/**
 * Test if running in Safari.
 * @type {Boolean}
 */
const isSafari =
  navigator.vendor &&
  navigator.vendor.indexOf("Apple") > -1 &&
  navigator.userAgent &&
  navigator.userAgent.indexOf("CriOS") == -1 &&
  navigator.userAgent.indexOf("FxiOS") == -1;

/**
 * Test if running in IOS.
 * @type {Boolean}
 */
const isIOS =
  // test for standard iPhone, iPod, and legacy iPad User Agents
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  // test for modern iPads running iPadOS
  // (which mimic macOS but have touch capabilities)
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/**
 * <p>Device Pixel Ratio (DPR).</p>
 * The ratio of physical pixels to CSS pixels, e.g.:
 * <ul>
 *  <li>1.0 for standard displays</li>
 *  <li>2.0 for retina screens</li>
 * </ul>
 * @type {Number}
 */
const pixelRatio = window.devicePixelRatio || 1;

/**
 * <p>Radius of the sphere.</p>
 * Subdivision sphere is a unit sphere and
 * therefore the current globe radius must be
 * restored to this value.
 * @type {Number}
 */
const sphereRadius = 0.98;

/**
 * <p>Radius of the earth in kilometers.</p>
 * <ul>
 *  <li>Mean-radius: 6,371,007.1809 m (radius of sphere of equal surface area)</li>
 *  <li>Semi-major axis (a): 6,378,137 m (equatorial radius)
 *  <li>Semi-minor axis (b): 6,356,752.3142 m (polar radius)</li>
 *  <li>Flattening (f): 1 / 298.257223563 </li>
 *  <li>First eccentricity (e): 0.0818191908426 </li>
 *  <li>First eccentricity squared (e²): 0.00669437999014 </li>
 * </ul>
 * @type {Number}
 */
const earthRadius = 6371;

/**
 * Earth semi-major axis of the {@link https://www.jpz.se/Html_filer/wgs_84.html WGS 84}.
 * @type {Number}
 */
const earthMajorAxis = 6378.137;

/**
 * First eccentricity of the {@link https://www.jpz.se/Html_filer/wgs_84.html WGS 84}.
 * @type {Number}
 */
const ecc = 0.081819190842622;

/**
 * Radius of a point location on chart.
 * @type {Number}
 */
const pointRadius = isIOS ? 1.5 / pixelRatio : 1.5;

/**
 * Size of a point location on globe.
 * @type {Number}
 */
const pointSize = isIOS ? 2 : 4;

/**
 * Meridian / Parallel width.
 * @type {Number}
 */
const lineWidth = isIOS ? 1 : 2;

/**
 * <p>Whether the meta key (Command or ⌘ on macOS) has been held down.</p>
 * <ul>
 *  <li>On macOS, the meta key is the Command key (⌘).</li>
 *  <li>On Windows and Linux, the meta key is the Control key (Ctrl).</li>
 * </ul>
 * @type {Boolean}
 */
const meta = (event) =>
  window.navigator.platform.indexOf("Mac") !== -1
    ? event.metaKey
    : event.ctrlKey;

/**
 * <p>Maximum latitude for Mercator projection.</p>
 * <ul>
 * <li>tan<sup>-1</sup>(sinh(π)) in degrees</li>
 * </ul>
 * @type {Number}
 */
const maxLatitude = 85.0511287798066;

/**
 * Current radius of the globe.
 * @type {Number}
 */
let globeRadius = sphereRadius;

/**
 * Whether the control key has been held down.
 * @type {Boolean}
 */
let controlPressed = false;

/**
 * Whether the alt key (Option or ⌥ on macOS)
 * has been held down.
 * @type {Boolean}
 */
let altPressed = false;

/**
 * Whether the zoom key has been held down.
 * @type {Boolean}
 */
let zoomPressed = false;

/**
 * Scaling factor applied to a radius so a line or a
 * point is rendered on top of its textured surface.
 * @type {Number}
 */
const dr = 1.001;

/**
 * Audio object for playing song from a given url link.
 * @type {Audio}
 */
const audio = new Audio();
/**
 * Animation song URL.
 * @type {String}
 */
const animSong = "/cwdc/13-webgl/extras/mp3/Golden (Huntrix song).mp3";

/**
 * A {@link https://en.wikipedia.org/wiki/Geographic_coordinate_system geographic coordinate system} (GCS) is a spherical or
 * geodetic coordinate system for measuring and communicating positions
 * directly on Earth as latitude and longitude.
 * @typedef GCS
 * @property {Number} longitude a geographic coordinate ∈ [-180°,180°] that specifies the east-west position of a point on Earth.
 * @property {Number} latitude a geographic coordinate ∈ [-90°,90°] that specifies a location's north-south position on Earth.
 * @see {@link https://www.ibm.com/docs/en/informix-servers/12.10.0?topic=data-geographic-coordinate-system Geographic coordinate system}
 * @see {@link https://desktop.arcgis.com/en/arcmap/latest/map/projections/about-geographic-coordinate-systems.htm What are geographic coordinate systems?}
 * @see {@link https://www.e-education.psu.edu/natureofgeoinfo/c2_p10.html The Nature of Geographic Information}
 */

/**
 * Returns an array with all float numbers extracted from a string.
 * @param {String} str given string.
 * @returns {Array<Number>} array of numbers extracted from the string, or empty if no match.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match String.prototype.match()}
 */
const extractNumbers = (str) =>
  str.match(/[+-]?\d+(\.\d+)?/g)?.map((v) => parseFloat(v)) || [];

/**
 * Returns an object with the latitude and longitude from the given location.
 * @param {Object} location given location.
 * @returns {Object<{latitude: Number, longitude: Number}>} cloned {@link GCS} coordinates.
 */
function getLatLon(location) {
  return {
    latitude: location.latitude,
    longitude: location.longitude,
  };
}

/**
 * Convert degrees to radians.
 * @param {Number} a angle in degrees.
 * @return {Number} angle in radians.
 * @function
 * @see {@link https://glmatrix.net/docs/module-glMatrix.html glMatrix.toRadian}
 */
const toRadian = glMatrix.toRadian;

/**
 * Convert radians to degrees.
 * @param {Number} a angle in radians.
 * @return {Number} angle in degrees.
 * @function
 */
const toDegrees = (a) => (a * 180) / Math.PI;

/**
 * <p>Convert an angle to its coterminal angle in the range [0°, 360°).</p>
 * Negative angles and angles greater than a full revolution are more awkward to work with
 * than those in the range of 0° to 360°, or 0 to 2π.
 * It would be convenient to replace those out-of-range angles with a
 * corresponding angle within the range of a single revolution.
 * @param {Number} n angle in degrees.
 * @param {Boolean} [degrees=true] whether the angle is in degrees (true) or radians (false).
 * @returns {Number} coterminal angle in the range [0°, 360°) or [0, 2π).
 * @function
 * @see {@link https://en.wikipedia.org/wiki/Coterminal_angle Initial and terminal objects}
 * @see {@link https://courses.lumenlearning.com/ccbcmd-math-1/chapter/coterminal-angles/ Coterminal Angles}
 * @see {@link https://codegolf.stackexchange.com/questions/118863/find-the-coterminal-angle-on-0-2%CF%80 Find the coterminal angle on [0, 2π)}
 * @see {@link https://www.omnicalculator.com/math/coterminal-angle Coterminal Angle Calculator}
 */
const coterminalAngle = (n, degrees = true) => {
  const twoPi = degrees ? 360 : Math.PI * 2;
  return ((n % twoPi) + twoPi) % twoPi;
};

/**
 * Convert kilometers to miles.
 * @param {Number} a distance in kilometers.
 * @return {Number} distance in miles.
 * @function
 */
const toMiles = (a) => a * 0.621371;

/**
 * <p>Convert kilometers to nautical miles.</p>
 * <p>A nautical mile is a unit of measurement used in
 * maritime and aviation contexts, defined as exactly 1.852 kilometers
 * (or approximately 1.15078 miles).
 * It is the length of one minute of latitude at the equator.</p>
 * <ul>
 *  <li>While one minute of latitude is consistently 1 NM,
 *      one minute of longitude only equals 1 NM at the equator.</li>
 *  <li>As you move toward the poles, the distance between longitude lines decreases.</li>
 *  <li>The {@link https://iho.int/ International Hydrographic Organization} adopted the
 *  "International Nautical Mile" in 1929 at exactly: 1 NM = 1,852 m.</li>
 *   <li>{@link https://grokipedia.com/page/Earth's_circumference Earth's circumference}:
 *        2 * π * {@link earthRadius} Km = 40030.1736 km
 *   <li> 40030 km / 360 / 60 = 1.8532407 km</li>
 * </ul>
 *
 * @param {Number} a distance in kilometers.
 * @return {Number} distance in nautical miles.
 * @function
 * @see {@link https://en.wikipedia.org/wiki/Nautical_mile Nautical mile}
 */
const toNauticalMiles = (a) => a * 0.539957;

/**
 * <p>Convert knots to kilometers per hour.</p>
 * The knot is a unit of speed equal to one nautical mile per hour, exactly 1.852 km/h
 * <p>Captains in the 1700s tossed ropes overboard with knots spaced out at 50 ft
 * and used a sand glass that measured half of a minute to approximate the speed of a ship
 * in nautical miles per hour.</p>
 * <ul>
 *  <li>50 ft / 0.5 min = 100 ft / 1 min × 1 nm / 6076 ft × 60 min / h = 0.9875 ≈ 1 nm / h</li>
 * </ul>
 * @param {Number} a speed in knots.
 * @return {Number} speed in kilometers per hour.
 * @function
 * @see {@link https://www.kingmanyachtcenter.com/why-boaters-use-knots-instead-of-miles-per-hour/ Why Boaters Use Knots Instead of Miles per Hour}
 */
const knotsTokmh = (a) => a * 1.852;

/**
 * <p>Convert nautical miles to kilometers.</p>
 * It is the length of one minute of latitude at the equator.
 * <ul>
 *   <li>{@link https://grokipedia.com/page/Earth's_circumference Earth's circumference}:
 *        2 * π * {@link earthRadius} Km = 40030.1736 km
 *   <li> 40030 km / 360 / 60 = 1.8532407 km</li>
 * </ul>
 * @param {Number} a distance in nautical miles.
 * @return {Number} distance in kilometers.
 * @function
 * @see {@link toNauticalMiles} for converting kilometers to nautical miles.
 */
const nmTokm = (a) => a * 1.8532407;

/**
 * <p>Object that enables language-sensitive number formatting.</p>
 * The format() method of Intl.NumberFormat instances formats a number
 * according to the locale and formatting options of this Intl.NumberFormat object.
 * <p>This instance formats a distance in kilometers to a string with the appropriate unit.
 * @param {Number} distance in kilometers.
 * @return {String} formatted distance in km.
 * @function
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat Intl.NumberFormat}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/format Intl.NumberFormat.prototype.format()}
 */
const fmtkm = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "kilometer",
  unitDisplay: "short",
  maximumFractionDigits: 1,
});

/**
 * <p>Object that enables language-sensitive number formatting.</p>
 * The format() method of Intl.NumberFormat instances formats a number
 * according to the locale and formatting options of this Intl.NumberFormat object.
 * <p>This instance formats a distance in miles to a string with the appropriate unit.</p>
 * @param {Number} distance in miles.
 * @return {Object} formatted distance in mi.
 * @function
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat Intl.NumberFormat}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/format Intl.NumberFormat.prototype.format()}
 */
const fmtmi = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "mile",
  unitDisplay: "short",
  maximumFractionDigits: 1,
});

/**
 * <p>Object that enables language-sensitive number formatting.</p>
 * The format() method of Intl.NumberFormat instances formats a number
 * according to the locale and formatting options of this Intl.NumberFormat object.
 * <p>This instance formats a distance in miles to a string with the appropriate unit.</p>
 * @param {Number} distance in nautical miles.
 * @return {Object} formatted distance in nm.
 * @function
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat Intl.NumberFormat}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/format Intl.NumberFormat.prototype.format()}
 */
const fmtnm = new Intl.NumberFormat("en-US", {
  style: "decimal",
  maximumFractionDigits: 1,
});

/**
 * <p>Object that enables language-sensitive number formatting.</p>
 * The format() method of Intl.NumberFormat instances formats a number
 * according to the locale and formatting options of this Intl.NumberFormat object.
 * <p>This instance formats an angle in degrees to a string with the appropriate unit.
 * @param {Number} angle in degrees.
 * @return {String} formatted angle in degrees.
 * @function
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat Intl.NumberFormat}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/format Intl.NumberFormat.prototype.format()}
 */
const fmtdeg = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "degree",
  unitDisplay: "narrow",
  maximumFractionDigits: 2,
});

/**
 * Check if the current model is a cylinder.
 * @return {Boolean} true if the current model is a cylinder, false otherwise.
 */
const isCylinder = () => element.models.value === "3";

/**
 * Check if the current model is a cone.
 * @return {Boolean} true if the current model is a cone, false otherwise.
 */
const isCone = () => element.models.value === "1";

/**
 * Check if the current model is a sphere.
 * @return {Boolean} true if the current model is a sphere, false otherwise.
 */
const isSphere = () =>
  element.models.value === "5" || element.models.value === "13";

/**
 * Check if the given character represents a cardinal direction (N, S, E, W).
 * @param {String} char a character to check.
 * @return {Boolean} true if the character is a cardinal direction, false otherwise.
 */
function isCardinalDirection(char) {
  return ["n", "s", "e", "w"].includes(char.toLowerCase());
}

/**
 * Returns the distance in minutes of longitude
 * from the equator to a given latitude on a Mercator chart (for a perfect sphere).
 * <pre>
 *    const gps = {@link gpsCoordinates}[location];
 *    const uv = {@link gcs2UV}(gps);
 *    const merc = {@link module:polyhedron.spherical2Mercator spherical2Mercator}(uv.s, uv.t);
 *    const mp = (merc.y * 2 - 1) * 10800;
 *                        or
 *    const mp = {@link toDegrees}({@link toMercator}({@link toRadian}(lat))) * 60;
 * </pre>
 * @param {Number} lat latitude in degrees.
 * @returns {Number} meridional parts in minutes of longitude.
 * @see {@link https://en.wikipedia.org/wiki/Meridional_parts Meridional parts}
 * @see {@link https://www.starpath.com/calc/Distance Calculators/parts.html | Meridional Parts Calculator}
 * @see {@link https://maritimecalc.com/meridional-parts-calculator/ Maritime Calculator}
 */
const meridionalParts = (lat) => toDegrees(toMercator(toRadian(lat))) * 60;

/**
 * <p>Calculates the ellipsoidal correction term for conformal mapping.</p>
 * When flattening f = 0 (a perfect sphere), {@link ecc eccentricity} e = 0.
 * Raising any non-zero fraction to the power of 0 simplifies the entire expression to 1,
 * reducing ellipsoidal equations back to their simpler spherical equivalents.
 * For Earth models like WGS 84 where e ≈ 0.081819,
 * this term slightly scales down the spherical radius to adjust for the equatorial bulge.
 * <p>Earth's equatorial diameter is about 43 km (27 mi) larger than its polar diameter,
 * and Saturn has the largest bulge in our solar system,</p>
 * @param {Number} lat geodetic latitude in radians.
 * @return {Number} ellipsoidal correction factor: ((1 − ecc * sin(lat)) / (1 + ecc * sin(lat))) <sup>ecc/2</sup>
 * @see {@link https://www.movable-type.co.uk/scripts/latlong.html#destPoint Movable Type Scripts}
 * @see {@link https://mathworld.wolfram.com/IsometricLatitude.html Isometric Latitude}
 * @see <figure>
 *      <a href="../images/spheroid.png"><img src="../images/spheroid.png" height="256"></a>
 *      <figcaption style="font-size: 120%">{@link https://www.unoosa.org/pdf/icg/2012/template/WGS_84.pdf WGS 84 Spheroid}</figcaption>
 *      </figure>
 */
const wgs84 = (lat) => {
  const slat = ecc * Math.sin(lat);
  return ((1 - slat) / (1 + slat)) ** (ecc / 2);
};

/**
 * <p>Convert latitude in radians to Mercator latitude.</p>
 * Latitude is {@link clamp clamped} to the range of [-maxLatitude, {@link maxLatitude}]
 * to avoid singularities at the poles.
 * <ul>
 *  <li> φ = lat, -π/2 < φ < π/2</li>
 *  <li> y(φ) = ln [tan (π/4 + φ/2)]</li>
 *  <li> -π ≤ y ≤ π for a square chart, -85.0511287798066 ≤ φ ≤ 85.0511287798066</li>
 *  or
 *  <li> e = 0.0818191908426, eccentricity of the WGS 84 reference ellipsoid</li>
 *  <li> y = ln [tan (π/4 + φ/2) * ((1 − e * sin(φ)) / (1 + e * sin(φ))) <sup>e/2</sup>], -π ≤ y ≤ π</li>
 * </ul>
 * @param {Number} lat latitude in radians ∈ (-π/2, π/2).
 * @param {Boolean} wgs whether to apply the {@link wgs84} ellipsoidal model.
 * @returns {Number} Mercator latitude coordinate ∈ [-π, π].
 * @see {@link module:polyhedron.spherical2Mercator spherical2Mercator}
 * @see {@link https://www.jpz.se/Html_filer/wgs_84.html How WGS 84 defines the Earth}
 * @see {@link https://www.sciencedirect.com/science/article/pii/S1195103624008553 Web Mercator and Raster Tile Maps}
 * @see <figure>
 *  <a href="../images/sphericalXellipsoidal.jpg"><img src="../images/sphericalXellipsoidal.jpg" width="256"></a>
 *  <figcaption style="font-size: 150%">Spherical X Ellipsoidal</figcaption>
 * </figure>
 */
const toMercator = (lat, wgs = false) => {
  lat = clamp(lat, toRadian(-maxLatitude), toRadian(maxLatitude));
  let tLat = Math.tan(Math.PI / 4 + lat / 2);
  if (wgs) tLat *= wgs84(lat);
  return Math.log(tLat);
};

/**
 * <p>Convert Mercator latitude in radians to spherical latitude.</p>
 * <ul>
 *    <li>y = lat, -π ≤ y ≤ π</li>
 *    <li>φ =	2 atan (exp (y)) - π/2, -85.051129° ≤ φ ≤ 85.051129°</li>
 * </ul>
 * @param {Number} y Mercator latitude in radians ∈ [-π, π].
 * @returns {Number} spherical latitude coordinate ∈ [-π/2, π/2].
 * @see {@link module:polyhedron.mercator2Spherical mercator2Spherical}
 */
const toSpherical = (y) => {
  return 2 * Math.atan(Math.exp(y)) - Math.PI / 2;
};

/**
 * </p>Convert a geocentric latitude difference in degrees to a Mercator isometric latitude difference in radians.</p>
 * A latitude difference is the angular distance (in degrees) between them,
 * measured north or south of the Equator.
 * <p>Geodetic uses a perpendicular line (normal) to the ellipsoidal surface;
 * geocentric uses a straight line drawn to the Earth's center.</p>
 * <p>Note that logarithms transform divisions in subtractions:</p>
 * <ul>
 *  <li>log(a/b) = log(a) - log(b)</li>
 *  <li>Δψ = {@link toMercator toMercator}(lat2, wgs) - toMercator(lat1, wgs)</li>
 * </ul>
 * @param {Number} lat1 first latitude in degrees.
 * @param {Number} lat2 second latitude in degrees.
 * @param {Boolean} wgs whether to apply the wgs84 ellipsoidal model.
 * @returns {Number} Δψ isometric latitude difference.
 * @see {@link module:polyhedron.spherical2Mercator spherical2Mercator}
 * @see {@link https://www.mdpi.com/2673-7418/4/2/8 Vector-Algebra Algorithms}
 * @see <a href="../images/geodetic-latitude-and-geocentric.png"><img src="../images/geodetic-latitude-and-geocentric.png" width="256"></a>
 */
const diffMercator = (lat1, lat2, wgs = false) => {
  lat1 = toRadian(clamp(lat1, -maxLatitude, maxLatitude));
  lat2 = toRadian(clamp(lat2, -maxLatitude, maxLatitude));
  const w = wgs ? wgs84(lat2) / wgs84(lat1) : 1;
  return Math.log(
    (Math.tan(Math.PI / 4 + lat2 / 2) / Math.tan(Math.PI / 4 + lat1 / 2)) * w,
  );
};

/**
 * Check if a given number is zero within a given tolerance.
 * @param {Number} a given number.
 * @param {Number} epsilon a sufficient small tolerance.
 * @returns {Boolean} |a| < epsilon.
 */
const isZero = (a, epsilon = 1e-5) => Math.abs(a) < epsilon;

/**
 * <p>Handle longitudinal crossing of anti-meridian for getting the shortest arc.</p>
 * return Math.abs(deltaLongitude) > Math.PI ? 2 * Math.PI - Math.abs(deltaLongitude) : Math.abs(deltaLongitude);
 * @param {Number} deltaLongitude difference between two longitudes in radians.
 * @param {Boolean} degrees whether the input is in degrees or radians (default: false).
 * @return {Number} adjusted difference (an arc less than 180 degrees).
 * @see
 * <figure>
 * <img src="../images/Conjugate_Angles.svg.png " title="Conjugate angles" height="200">
 * <figcaption style="font-size: 200%">Conjugate (explementary) {@link https://en.wikipedia.org/wiki/Angle angles}.</figcaption>
 * </figure>
 */
function antimeridianCrossing(deltaLongitude, degrees = false) {
  const antimeridian = degrees ? 180 : Math.PI;
  if (Math.abs(deltaLongitude) > antimeridian) {
    if (deltaLongitude > 0) {
      deltaLongitude -= 2 * antimeridian;
    } else {
      deltaLongitude += 2 * antimeridian;
    }
  }
  return deltaLongitude;
}

/**
 * <p>Wrap longitude to the range [-180°, 180°).</p>
 * <p>Longitudes are typically expressed in the range of -180° to 180°,
 * where positive values indicate east of the Prime Meridian
 * and negative values indicate west.</p>
 * @param {Number} longitude in degrees.
 * @returns {Number} wrapped longitude in the range [-180°, 180°).
 * @see {@link https://en.wikipedia.org/wiki/Longitude Longitude}
 */
function wrapLongitude(longitude) {
  const wrapped = (longitude + 180) % 360;
  return wrapped < 0 ? wrapped + 180 : wrapped - 180;
}

/**
 * <p>Wrap latitude to the range [-90°, 90°).</p>
 * <p>Latitudes are typically expressed in the range of -90° to 90°,
 * where positive values indicate north of the Equator
 * and negative values indicate south.</p>
 * Wrapping latitude is slightly more complex than wrapping longitude because,
 * unlike longitude which repeats every 360°, latitude "bounces" or
 * reverses direction at the poles (90°) and (-90°).
 * @param {Number} latitude in degrees.
 * @returns {Number} wrapped latitude in the range [-90°, 90°).
 * @see {@link https://en.wikipedia.org/wiki/Latitude Latitude}
 */
function wrapLatitude(lat) {
  // Use a 360-degree period for the math, shifted so 0 is the starting point
  const wrapped = (lat + 90) % 360;
  // If result is negative, adjust to positive range
  const absolute = wrapped < 0 ? wrapped + 360 : wrapped;

  // Between 0-180, it's the upward path; 180-360 is the downward path
  if (absolute > 180) {
    return 270 - absolute;
  } else {
    return absolute - 90;
  }
}

/**
 * <p>Canvas element and its tooltip.</p>
 * <p>Canvas is used for drawing the globe and its tooltip is used for displaying
 * the {@link GCS} coordinates (longitude and latitude) on the globe when pointer is moved upon.</p>
 * <p>Canvas is a bitmap element that can be used to draw graphics on the fly via scripting (usually JavaScript).
 * It is a part of the HTML5 specification and is supported by all modern browsers.</p>
 * <p>Tooltip is a small pop-up box that appears when the user hovers over an element.
 * It is used to provide additional information about the element, such as its coordinates.</p>
 * <p>Both canvas and tooltip are used to provide a better user experience
 * by allowing the user to interact with the globe and see its coordinates.</p>
 * @type {HTMLCanvasElement}
 */
const canvas = document.getElementById("theCanvas");

/**
 * <p>Tooltip element for displaying {@link GCS} coordinates on the globe.</p>
 * <p>Tooltip is a small pop-up box that appears when the user hovers over
 * an element. It is used to provide additional information about the element,
 * such as its coordinates.</p>
 * <p>Tooltip is used to provide a better user experience by allowing the user
 * to interact with the globe and see its coordinates.</p>
 * @type {HTMLElement}
 */
const canvastip = document.getElementById("canvastip");

/**
 * Increment/decrement {@link currentLocation} only for locations in country.
 * @type {String}
 */
let country = "";

/**
 * Returns whether cities are selected by date or longitude.
 * @returns {Array<Number>} cities.byDate | cities.byLongitude.
 */
const getCitiesSelector = () =>
  selector.cities ? cities.byDate : cities.byLongitude;

/**
 * HTML elements in the interface.
 * @type {Object}
 * @property {HTMLInputElement} mesh checkbox
 * @property {HTMLInputElement} axes radio
 * @property {HTMLInputElement} equator checkbox
 * @property {HTMLInputElement} hws checkbox
 * @property {HTMLInputElement} fix_uv checkbox
 * @property {HTMLInputElement} merc checkbox
 * @property {HTMLInputElement} cull checkbox
 * @property {HTMLInputElement} texture checkbox
 * @property {HTMLSelectElement} textures select
 * @property {HTMLSelectElement} models select
 * @property {HTMLImageElement} textimg img
 * @property {HTMLInputElement} tooltip checkbox
 * @property {HTMLInputElement} tip checkbox
 * @property {HTMLInputElement} php checkbox
 * @property {HTMLInputElement} print button
 * @property {HTMLInputElement} screenshot checkbox
 * @property {HTMLButtonElement} closest button
 * @property {HTMLButtonElement} next button
 * @property {HTMLButtonElement} previous button
 * @property {HTMLButtonElement} animation button
 * @property {HTMLInputElement} byDate checkbox
 * @property {HTMLInputElement} locations checkbox
 * @property {HTMLInputElement} timeline range
 * @property {HTMLLabelElement} lblTimeline label
 * @property {HTMLDataListElement} steplist list
 * @property {HTMLSelectElement} country select
 * @property {HTMLInputElement} loxodrome checkbox
 * @property {HTMLCanvasElement} canvasimg canvas
 * @property {HTMLInputElement} latitude input
 * @property {HTMLInputElement} longitude input
 * @property {HTMLDivElement} locInfo div
 * @property {HTMLInputElement} search div
 * @property {HTMLSelectElement} city select
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement HTMLElement}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement HTMLInputElement}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLSelectElement HTMLSelectElement}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement HTMLImageElement}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement HTMLCanvasElement}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLLabelElement HTMLLabelElement}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLDataListElement HTMLDataListElement}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLButtonElement HTMLButtonElement}
 */
const element = {
  mesh: document.getElementById("mesh"),
  axes: document.getElementById("axes"),
  equator: document.getElementById("equator"),
  hws: document.getElementById("hws"),
  fix_uv: document.getElementById("fixuv"),
  merc: document.getElementById("mercator"),
  cull: document.getElementById("culling"),
  texture: document.getElementById("texture"),
  textures: document.getElementById("textures"),
  models: document.getElementById("models"),
  textimg: document.getElementById("textimg"),
  tooltip: document.getElementById("tooltip"),
  tip: document.getElementById("tip"),
  php: document.getElementById("php"),
  print: document.getElementById("print"),
  screenshot: document.getElementById("screenshot"),
  closest: document.getElementById("cls"),
  next: document.getElementById("next") || null,
  previous: document.getElementById("prev") || null,
  animation: document.getElementById("anim"),
  byDate: document.getElementById("cities"),
  locations: document.getElementById("locs"),
  timeline: document.getElementById("timeline"),
  lblTimeline: document.getElementById("lblTimeline"),
  steplist: document.getElementById("steplist"),
  country: document.getElementById("country"),
  loxodrome: document.getElementById("loxodrome"),
  canvasimg: document.getElementById("canvasimg"),
  latitude: document.getElementById("lat"),
  longitude: document.getElementById("lon"),
  locinfo: document.querySelector("#locInfo"),
  search: document.querySelector("#search"),
  city: document.querySelector("#city"),
};

/**
 * Color table used in the {@link colorShader shader} for different path types.
 * The keys of the table are the path types and
 * the values are the corresponding RGBA or HTML5 color values.
 * <ul>
 *  ------- {@link drawParallel lines} -----------------
 *  <li>loxodrome: [1,0,1,1]    // magenta</li>
 *  <li>meridian: [1,0,0,1]     // red</li>
 *  <li>great_circle: [0,1,1,1] // cyan</li>
 *  <li>normal: [1,1,0,1]       // yellow</li>
 *  ------- {@link pointsOnLocations points} --------------
 *  <li>unknown: [0,0,1]        // blue</li>
 *  <li>null: [0,0,0],          // black</li>
 *  <li>poiAD: [1,0,0]          // red</li>
 *  <li>poiBC: [1,1,0]          // yellow</li>
 *  ------- {@link rhumbLine HTML5} -------------
 *  <li>rhumb: "magenta"</li>
 *  <li>mer: "red"</li>
 *  <li>gc: "cyan"</li>
 *  <li>un: "blue"</li>
 *  <li>nu: "black"</li>
 *  <li>ad: "red"</li>
 *  <li>bc: "yellow"</li>
 * </ul>
 * @type {Object<String, Array<Number>|String>}
 */
const colorTable = {
  loxodrome: [1.0, 0.0, 1.0, 1.0], // magenta
  meridian: [1.0, 0.0, 0.0, 1.0], // red
  great_circle: [0.0, 1.0, 1.0, 1.0], // cyan
  normal: [1.0, 1.0, 0.0, 1.0], // yellow
  unknown: [0.0, 0.0, 1.0], // blue
  null: [0.0, 0.0, 0.0], // black
  poiAD: [1.0, 0.0, 0.0], // red
  poiBC: [1.0, 1.0, 0.0], // yellow
  rhumb: "magenta",
  mer: "red",
  gc: "cyan",
  un: "blue",
  nu: "black",
  ad: "red",
  bc: "yellow",
  tl: "#FF5733",
};

/**
 * Convert spherical coordinates to {@link GCS}
 * (longitude, latitude).
 * @param {Object<{s:Number,t:Number}>} uv spherical coordinates ∈ [0,1]}.
 * @return {Object<{longitude: Number, latitude: Number}>} longitude ∈ [-180°,180°], latitude ∈ [-90°,90°].
 * @function
 */
const spherical2gcs = (uv) => {
  // Convert UV coordinates to longitude and latitude
  return {
    longitude: uv.s * 360 - 180,
    latitude: uv.t * 180 - 90,
  };
};

/**
 * Convert from {@link GCS}
 * (longitude, latitude) to UV coordinates.
 * @param {GCS} gcs longitude ∈ [-180°,180°], latitude ∈ [-90°,90°].
 * @return {Object<{s: Number, t: Number}>} UV coordinates ∈ [0,1].
 * @function
 */
const gcs2UV = (gcs) => {
  // Convert longitude and latitude to UV coordinates.
  return {
    s: (gcs.longitude + 180) / 360,
    t: (gcs.latitude + 90) / 180,
  };
};

/**
 * Convert from {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL UV coordinates}
 * (s, t) to {@link https://en.wikipedia.org/wiki/Spherical_coordinate_system spherical coordinates}.
 * @param {Object<{s: Number,t:Number}>} uv ∈ [0,1].
 * @return {Array<{Number, Number}>} spherical coordinates ∈ [0,2π] x [0,π].
 * @function
 */
const UV2Spherical = (uv) => {
  return [uv.s * 2 * Math.PI, -uv.t * Math.PI];
};

/**
 * Convert from {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL UV coordinates}
 * (s, t) to {@link https://en.wikipedia.org/wiki/Spherical_coordinate_system cylindrical coordinates}.
 * @param {Object<{s: Number,t:Number}>} uv ∈ [0,1].
 * @param {Boolean} [merc=mercator] apply mercator transformation if true.
 * @return {Array<{Number, Number, Number}>} cylindrical coordinates: [r, θ, y].
 * @function
 */
function UV2Cylindrical(uv, merc = mercator) {
  if (merc) {
    uv.t = spherical2Mercator(uv.s, uv.t).y;
  }
  const { r, height } = getCylinderParameters(mercator);
  const y = height * (uv.t - 0.5);
  const phi = uv.s * 2 * Math.PI - Math.PI;
  return [r, phi, y];
}

/**
 * Convert from {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL UV coordinates}
 * (s, t) to {@link https://en.wikipedia.org/wiki/Spherical_coordinate_system conical coordinates}.
 * @param {Object<{s: Number,t:Number}>} uv ∈ [0,1].
 * @param {Boolean} [merc=mercator] apply mercator transformation if true.
 * @return {Array<{Number, Number, Number, Number}>} conical coordinates: [r, h, θ, y].
 * @function
 */
function UV2Conical(uv, merc = mercator) {
  if (merc) {
    uv.t = spherical2Mercator(uv.s, uv.t).y;
  }
  const { r, height } = getConeParameters();
  const y = height * (uv.t - 0.5);
  const phi = uv.s * 2 * Math.PI - Math.PI;
  return [r, height, phi, y];
}

/**
 * <p>Modulo operation that handles negative numbers correctly.<p>
 * Always takes the sign of the divisor, i.e.,
 * the result is always non-negative if the divisor is positive,
 * @param {Number} n dividend.
 * @param {Number} m divisor.
 * @returns {Number} modulo of n mod m.
 */
const mod = (n, m) => ((n % m) + m) % m;

/**
 * <p>Calculate distances on the globe using the Haversine Formula.</p>
 * <pre>
 * Haversine
 * formula:   a = sin²(Δφ/2) + cos φ1 ⋅ cos φ2 ⋅ sin²(Δλ/2)
 *            c = 2 ⋅ atan2( √a, √(1−a) )
 *            d = R ⋅ c
 *
 * where:     φ is latitude, λ is longitude, R is earth’s radius (mean radius = 6,371km);
 * note:      angles need to be in radians to pass to trig functions!
 * </pre>
 * Usage:
 * <pre>
 *  const distance = haversine(
 *        gpsCoordinates["Alexandria"],
 *        gpsCoordinates["Aswan"],
 *  );
 *  console.log(`Distance: ${Math.round(distance.m, 3)} m`);
 *  console.log(`Distance: ${Math.round(distance.km, 3)} km`);
 *
 *  >> Distance: 843754 m
 *  >> Distance: 844 km
 * </pre>
 * @param {GCS} gcs1 first pair of gcs coordinates.
 * @param {GCS} gcs2 second pair of gcs coordinates.
 * @param {Number} [R=earthRadius] radius of the globe in kilometers (default: 6371 km).
 * @return {Number} distance between gcs1 and gcs2.
 * @see {@link https://en.wikipedia.org/wiki/Haversine_formula Haversine formula}
 * @see {@link https://community.esri.com/t5/coordinate-reference-systems-blog/distance-on-a-sphere-the-haversine-formula/ba-p/902128 Distance on a sphere: The Haversine Formula}
 * @see {@link https://www.distancecalculator.net/from-alexandria-to-aswan Distance from Alexandria to Aswan}
 */
function haversine(gcs1, gcs2, R = earthRadius) {
  // Coordinates in decimal degrees (e.g. 2.89078, 12.79797)
  const { latitude: lat1, longitude: lon1 } = gcs1;
  const { latitude: lat2, longitude: lon2 } = gcs2;

  const phi_1 = toRadian(lat1);
  const phi_2 = toRadian(lat2);

  const delta_phi = toRadian(lat2 - lat1);
  const delta_lambda = toRadian(lon2 - lon1);

  const a =
    Math.sin(delta_phi / 2.0) ** 2 +
    Math.cos(phi_1) * Math.cos(phi_2) * Math.sin(delta_lambda / 2.0) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const km = R * c; // distance in kilometers
  const m = km * 1000; // distance in meters

  return { m, km };
}

/**
 * <p>Calculate the bearing angle between two {@link GCS} coordinates.</p>
 * A bearing (or azimuth) angle is a horizontal, clockwise angle measured from North (000°)
 * to determine direction in navigation and surveying.
 * It is represented using three figures (e.g., 045° for Northeast)
 * in the range [000°, 360°).
 * <pre>
 * Formula:   Δψ = ln( tan(π/4 + φ2/2) / tan(π/4 + φ1/2) )
 *            θ = atan2(Δλ, Δψ)
 *
 * where:     φ is geodetic latitude, ψ is isometric latitude, λ is longitude,
 *            Δλ is taking shortest route (<180°), R is the earth’s radius,
 *            ln is natural log
 *
 * note:  if the two locations are on the same parallel (Δφ = 0),
 *        the bearing angle is either 90° or 270°
 *        atan2(±y, 0) is ±π/2, which corresponds to -90° or 90° in degrees.
 *        atan2(0,0) is 0, which corresponds to 0° in degrees.
 * </pre>
 * @param {GCS} gcs1 first pair of gcs coordinates.
 * @param {GCS} gcs2 second pair of gcs coordinates.
 * @return {Number} bearing angle in degrees from gcs1 to gcs2.
 * @see {@link https://www.mathsteacher.com.au/year7/ch08_angles/07_bear/bearing.htm Bearings}
 * @see {@link https://en.wikipedia.org/wiki/Bearing_(navigation) Bearing (navigation)}
 * @see {@link https://www.youtube.com/watch?v=FI7C8VlbYfI Use a Lensatic Compass with a map & without}
 * @see {@link https://www.youtube.com/watch?v=t650zKlkisw The Easiest Way to Navigate With a Compass}
 * @see {@link https://www.techscience.com/RIG/v33n1/57061/html New Definitions of the Isometric Latitude and the Mercator Projection}
 */
function bearingAngle(gcs1, gcs2) {
  let deltaLongitude = toRadian(gcs2.longitude - gcs1.longitude);

  deltaLongitude = antimeridianCrossing(deltaLongitude);

  // difference in isometric latitude
  const deltaLatitude = diffMercator(gcs1.latitude, gcs2.latitude);

  return coterminalAngle(toDegrees(Math.atan2(deltaLongitude, deltaLatitude)));
}

/**
 * <p>Returns the azimuth and loxodromic distance between two {@link GCS} coordinates,
 * by calculating their meridional parts found in navigation tables such as
 * {@link https://www.survivorlibrary.com/library/useful_tables_from_the_practical_navigator_1874.pdf Bowditch's practical navigator}
 * and {@link https://www.scribd.com/document/779373992/MERIDIONAL-PARTS-Nories-Tables Norie's tables}.</p>
 * <p>Azimuth is the clockwise angle between the north direction and the line connecting
 * the two points and loxodromic distance is their distance along a loxodrome (rhumb line).</p>
 * Since the calculation of the loxodromic distance relies on the difference of meridional parts,
 * which is expressed in nautical miles, there is no need to pass the radius of the globe
 * as a parameter to calculate it.
 * @param {Number} lat1 latitude of the first point in degrees.
 * @param {Number} lon1 longitude of the first point in degrees.
 * @param {Number} lat2 latitude of the second point in degrees.
 * @param {Number} lon2 longitude of the second point in degrees.
 * @returns {Object<{bearing: Number, loxdist: Number, mp1: Number, mp2: Number}>}
 * bearing angle in degrees, <br>
 * loxodromic distance in kilometers between (lat1, lon1) and (lat2, lon2) and <br>
 * meridional parts mp1 and mp2.
 * @see {@link https://maritimesa.org/nautical-science-grade-11/2020/10/15/mercator-sailings/ Mercator Sailings}
 * @see {@link https://navlist.net/Mercator-Sailing-Meridional-Parts-Silverberg-dec-2014-g29514 Mercator Sailing and Meridional Parts}
 */
function getAzimuthAndLoxodromeDistance(lat1, lon1, lat2, lon2) {
  const mp1 = meridionalParts(lat1) || 0;
  const mp2 = meridionalParts(lat2) || 0;
  const dmp = mp2 - mp1; // in degrees and minutes
  let bearing, loxdist;
  const dlong = antimeridianCrossing(lon2 - lon1, true) * 60; // in minutes
  if (!isZero(dmp)) {
    const dlat = (lat2 - lat1) * 60; // in minutes
    bearing = toDegrees(Math.atan2(dlong, dmp));
    if (bearing < 0) bearing += 360;
    loxdist = nmTokm(Math.abs(dlat / Math.cos(toRadian(bearing))));
  } else {
    // if the two locations are on the same parallel,
    // the bearing is either 90° or 270°
    bearing = lon2 > lon1 ? 90 : 270;
    loxdist = nmTokm(Math.abs(dlong * Math.cos(toRadian(lat1))));
  }
  return { bearing, loxdist, mp1, mp2 };
}

/**
 * Three.js module.
 * @author Ricardo Cabello ({@link https://coopermrdoob.weebly.com/ Mr.doob})
 * @since 24/04/2010
 * @license Licensed under the {@link https://www.opensource.org/licenses/mit-license.php MIT license}
 * @external three
 * @see {@link https://threejs.org/docs/#manual/en/introduction/Installation Installation}
 * @see {@link https://discoverthreejs.com DISCOVER three.js}
 * @see {@link https://riptutorial.com/ebook/three-js Learning three.js}
 * @see {@link https://github.com/mrdoob/three.js github}
 * @see {@link http://cindyhwang.github.io/interactive-design/Mrdoob/index.html An interview with Mr.doob}
 * @see {@link https://experiments.withgoogle.com/search?q=Mr.doob Experiments with Google}
 * @see <a href="/cwdc/13-webgl/lib/three.txt">Notes</a>
 */

/**
 * <p>Main three.js namespace.</p>
 * <a href="/cwdc/13-webgl/examples/three/content/doc-example/index.html">Imported</a> from {@link external:three three.module.js}
 *
 * @namespace THREE
 */

/**
 * <p>A representation of mesh, line, or point geometry.</p>
 * Includes vertex positions, face indices, normals, colors, UVs,
 * and custom attributes within buffers, reducing the cost of
 * passing all this data to the GPU.
 * @class BufferGeometry
 * @memberof THREE
 * @see {@link https://threejs.org/docs/#api/en/core/BufferGeometry BufferGeometry}
 */

// default texture
const defTexture = document
  .getElementById("textures")
  .querySelector("[selected]");

/**
 * Array holding image file names to create textures from.
 * @type {Array<String>}
 */
const imageFilename = [defTexture ? defTexture.text : "BigEarth.jpg"];

/**
 * Current texture index.
 * @type {Number}
 */
let textureCnt = defTexture ? +defTexture.value : 0;

/**
 * Indicates whether not use the texture from the model.
 * @type {Boolean}
 */
let noTexture;

/**
 * Texture image.
 * @type {HTMLImageElement}
 * @see {@link ImageLoadCallback}
 */
let image = null;

/**
 * Maximum Number of subdivisions to turn a polyhedron into a sphere.
 * @type {Number}
 */
let maxSubdivisions = limit.dod;

/**
 * Number of subdivisions to turn a polyhedron into a sphere.
 * @type {Number}
 */
let numSubdivisions = 0;

/**
 * Scale applied to a model to make its size adequate for rendering.
 * @type {Number}
 */
let mscale = 1;

/**
 * <p>A set of world locations given by their {@link https://www.gps-coordinates.net/ GPS coordinates}.</p>
 * These locations are {@link event:load read} from a <a href="/cwdc/13-webgl/extras/locations.json">json file</a>.
 * @type {Object<location:String, attributes:Object>}
 * @property {String} location name of the site, e.g., "Paris".
 * @property {Object} attributes
 * @property {String} attributes.country site's country.
 * @property {String} attributes.remarkable site's historical figure.
 * @property {Number} attributes.longitude site's longitude.
 * @property {Number} attributes.latitude site's latitude.
 */
let gpsCoordinates = null;

/**
 * Name of the current city location.
 * @type {String}
 */
let currentLocation = null;

/**
 * Attributes of the previous city location.
 * @type {gpsCoordinates}
 */
let previousLocation = { country: "Rio, Brazil" };

/**
 * <p>Checks if a city name contains the search string.</p>
 * @param {String} c city name.
 * @param {String} str search string.
 * @returns {Boolean} true if the city name contains the search string,
 *                    false otherwise.
 */
const searchByCity = (c, str) => c.toLowerCase().includes(str);

/**
 * Checks if a city country contains the search string.
 * @param {String} c city name.
 * @param {String} str search string.
 * @returns {Boolean} true if the city country contains the search string,
 *                    false otherwise.
 */
const searchByCountry = (c, str) =>
  gpsCoordinates[c].country.toLowerCase().includes(str);

/**
 * Checks if a city has a remarkable site that contains the search string.
 * @param {String} c city name.
 * @param {String} str search string.
 * @returns {Boolean} true if the city has a remarkable site that contains the search string,
 *                    false otherwise.
 */
const searchByRemarkable = (c, str) => {
  for (const i of gpsCoordinates[c].remarkable) {
    let item = i.split(",");
    if (item.length > 1) {
      // remove last element because it is a date
      item = item.slice(0, -1);
    }
    if (item.join().toLowerCase().includes(str)) {
      return true;
    }
  }
  return false;
};

/**
 * <p>Adds an {@link https://en.wikipedia.org/wiki/Emoji emoji} symbol to all countries in a given array.</p>
 * If the symbol is empty, the first symbol of all countries is removed.
 * @param {Array<String>} c country array.
 * @param {String} str symbol.
 */
const addSymbolInCountry = (arr, str = "") => {
  if (!arr) return;
  const len = "🔎".length; // ct[0].length is 1 not 2, go figure...
  for (const c of arr) {
    const ct = gpsCoordinates[c].country;
    gpsCoordinates[c].country = str === "" ? ct.slice(len) : str.concat(ct);
  }
};

/**
 * Checks if a city name, city country or city remarkable site contains the search string.
 * @param {String} c city name.
 * @param {String} str search string.
 * @returns {Boolean} true if the search string was found, or false otherwise.
 */
const searchByAnything = (c, str) => {
  return (
    searchByCity(c, str) ||
    searchByCountry(c, str) ||
    searchByRemarkable(c, str)
  );
};

/**
 * Search predicate: by {@link searchByCity city}, {@link searchByCountry country},
 * {@link searchByRemarkable remarkable} or {@link searchByAnything anything}.
 * @type {Function}
 */
let searchPredicate = searchByAnything;

/**
 * Search result.
 * @type {Array<String>}
 */
let searchResult;

/**
 * Object with arrays of city names ordered by different keys.
 * @type {Object}
 * @property {Array<String>} byLongitude city names ordered by longitude.
 * @property {Array<String>} byDate city names ordered by date.
 * @property {Array<String>} current current city names.
 * @property {String} previous previous city name.
 * @property {Array<Number>} timeline list of city years.
 * @property {Array<Number>} longitude list of city longitudes.
 * @property {Array<String>} country city names in the selected country.
 * @property {Array<{String,Number}>} nameToDate map of city names to dates.
 * @property {Array<{String,Number}>} nameToLongitude map of city names to longitudes.
 */
const cities = {
  byLongitude: null,
  byDate: null,
  current: null,
  previous: previousLocation.country,
  timeline: null,
  longitude: null,
  country: null,
  nameToDate: null,
  nameToLongitude: null,
};

/**
 * Current cursor position onto globe.
 * @type {Object<{x:Number,y:Number}>}
 */
let cursorPosition = {
  x: 0,
  y: 0,
};

/**
 * Current meridian onto globe.
 * @type {GCS}
 */
const currentMeridian = { longitude: 0, latitude: 0 };

/**
 * Phong highlight position on screen.
 * @type {vec2}
 */
const phongHighlight = [];

/**
 * Turn display status of the model on/off.
 * @type {Object}
 * @property {Boolean} lines mesh and normals.
 * @property {Boolean} texture lines x texture.
 * @property {Boolean} axes coordinate axes.
 * @property {Boolean} paused Arcball x rotation.
 * @property {Boolean} intrinsic rotation around global x local axes.
 * @property {Boolean} equator parallel and meridian of the current location.
 * @property {Boolean} hws model's triangulation algorithm source: three.js x hws.
 * @property {Boolean} tooltip location information.
 * @property {Boolean} cities sequential location traversal order.
 * @property {Boolean} locations location points.
 */
const selector = {
  lines: document.getElementById("mesh").checked,
  texture: document.getElementById("texture").checked,
  axes: document.getElementById("axes").checked,
  paused: document.getElementById("pause").checked,
  intrinsic: document.getElementById("intrinsic").checked,
  equator: document.getElementById("equator").checked,
  hws: document.getElementById("hws").checked,
  tooltip: document.getElementById("tip").checked,
  cities: document.getElementById("cities").checked,
  locations: document.getElementById("locs").checked,
};

/**
 * Arcball.
 * @type {SimpleRotator}
 */
let rotator;

/**
 * Vertex coordinates for creating the axes.
 * @type {Float32Array}
 */
// prettier-ignore
const axisVertices = new Float32Array([
  0.0, 0.0, 0.0,
  1.5, 0.0, 0.0,
  0.0, 0.0, 0.0,
  0.0, 1.5, 0.0,
  0.0, 0.0, 0.0,
  0.0, 0.0, 1.5
]);

/**
 * Vertex coordinates for creating a great circle in the Mercator map.
 * @type {Array<Object>}
 */
let mercatorVertices = null;

/**
 * Colors for creating the axes.
 * @type {Float32Array}
 */
// prettier-ignore
const axisColors = new Float32Array([
  1.0, 0.0, 0.0, 1.0,
  1.0, 0.0, 0.0, 1.0,
  0.0, 1.0, 0.0, 1.0,
  0.0, 1.0, 0.0, 1.0,
  0.0, 0.0, 1.0, 1.0,
  0.0, 0.0, 1.0, 1.0
]);

// A few global variables...

/**
 * <p>Light properties.</p>
 * Ambient, diffuse and specular.
 * <p>Remember this is column major.</p>
 * @type {Object<String:Float32Array>}
 */
// prettier-ignore
const lightPropElements = {
  // generic white light.
  white_light: new Float32Array([
                    0.5, 0.5, 0.5,
                    0.6, 0.6, 0.6,
                    0.7, 0.7, 0.7
  ]),

  // blue light with red specular highlights
  // (because we can)
  blue_red: new Float32Array([
                0.2, 0.2, 0.2,
                0.0, 0.0, 0.7,
                0.7, 0.0, 0.0
  ])
};

/**
 * <p>Material properties.</p>
 * Ambient, diffuse and specular.
 * <p>Remember this is column major.</p>
 * @type {Object<String:Float32Array>}
 * @see {@link http://devernay.free.fr/cours/opengl/materials.html OpenGL/VRML Materials}
 * @see {@link https://docs.unity3d.com/Manual/StandardShaderMaterialCharts.html Material charts}
 */
// prettier-ignore
const matPropElements = {
  shiny_brass: new Float32Array([
                0.33, 0.22, 0.03,
                0.78, 0.57, 0.11,
                0.99, 0.91, 0.81
  ]),

  shiny_green_plastic: new Float32Array([
                        0.3, 0.3, 0.3,
                        0.0, 0.8, 0.0,
                        0.8, 0.8, 0.8
  ]),

  // very fake looking white
  // useful for testing lights
  fake_white: new Float32Array([
                  1, 1, 1,
                  1, 1, 1,
                  1, 1, 1
  ]),

  // clay or terracotta
  clay: new Float32Array([
        0.75, 0.38, 0.26,
        0.75, 0.38, 0.26,
        0.25, 0.20, 0.15 // weak specular highlight similar to diffuse color
  ]),
};

/**
 * <p>Specular term exponent used in the
 * {@link https://en.wikipedia.org/wiki/Phong_reflection_model Phong reflection model}.</p>
 * One entry for each material property.
 * @type {Array<Number>}
 */
const shininess = [28.0, 30, 20.0, 10.0, 200, 400];

/**
 * The OpenGL context.
 * @type {WebGL2RenderingContext}
 */
let gl;

/**
 * Current model data.
 * @type {modelData}
 */
let theModel;

/**
 * Array with normal end points.
 * @type {Float32Array}
 */
let normal;

/**
 * Array with edges end points.
 * @type {Float32Array}
 */
let lines;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let vertexBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let vertexNormalBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let texCoordBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let indexBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let axisBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let colorBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let normalBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let lineBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let parallelBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let locationsBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let meridianBuffer;

/**
 * Handle to a buffer on the GPU.
 * @type {WebGLBuffer}
 */
let axisColorBuffer;

/**
 * Handle to the texture object on the GPU.
 * @type {WebGLTexture}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/createTexture createTexture() method}
 */
let textureHandle;

/**
 * Handle to the compiled shader program on the GPU.
 * @type {WebGLShader}
 */
let lightingShader;

/**
 * Handle to the compiled shader program on the GPU.
 * @type {WebGLShader}
 */
let colorShader;

/**
 * <p>Model matrix.</p>
 * <p>Transforms from model coordinates to world coordinates.</p>
 * Used only when rotating the model around the coordinate axes
 * {@link frame (intrinsic or extrinsic rotations)}
 * or along a meridian.
 * <p>A rotation along a parallel corresponds to an intrinsic
 * rotation around the y-axis.</p>
 * @type {mat4}
 * @see {@link modelM}
 */
let modelMatrix = mat4.create();

/**
 * Rotation axis.
 * @type {String}
 */
let axis = document.querySelector('input[name="rot"]:checked').value;

/**
 * Distance unit:
 * 0: km, 1: mi, 2: nm
 * @type {String}
 */
let unit = document.querySelector('input[name="unit"]:checked').value;

/**
 * Whether uv spherical coordinates should be "fixed",
 * when converted from cartesian
 * {@link https://vcg.isti.cnr.it/Publications/2012/Tar12/jgt_tarini.pdf (seamless)}.
 * @type {Boolean}
 * @see {@link https://forum.unity.com/threads/what-is-this-mipmap-artifact.657052/ What is this mipmap artifact?}
 * @see {@link https://bgolus.medium.com/distinctive-derivative-differences-cce38d36797b Distinctive Derivative Differences}
 */
let fixuv = document.querySelector("#fixuv").checked;

/**
 * Whether to use a
 * {@link https://en.wikipedia.org/wiki/Mercator_projection Mercator projection}.
 * @type {Boolean}
 * @see {@link https://globe-3d-2m2vlb3ft.now.sh Globe}
 * @see {@link https://forum.unity.com/threads/unity-shader-map-projection-mercator-to-equirectangular-or-lambert-azimuthal-equal-area.813987/ Unity shader, Mercator to equirectangular}
 */
let mercator = document.querySelector("#mercator").checked;

/**
 * Whether to plot loxodromes.
 * @type {Boolean}
 */
let loxodrome = document.querySelector("#loxodrome").checked;

/**
 * Whether the texture represents a map.
 * @type {Boolean}
 */
let isMap = false;

/**
 * Toggle back face culling on/off.
 * @type {Boolean}
 * @see {@link https://learnopengl.com/Advanced-OpenGL/Face-culling Face culling}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/frontFace frontFace() method}
 */
let culling = document.querySelector("#culling").checked;

/**
 * Camera position.
 * @type {vec3}
 */
const eye = vec3.fromValues(0, 0, 5.5);
// const eye = vec3.fromValues(1.77, 3.54, 3.0);

/**
 * <p>Light Position.</p>
 * Phong illumination model will highlight
 * the projection of this position
 * on the current model.
 * <p>In the case of a sphere, it will trace the equator,
 * if no other rotation is applied by the user.</p>
 * @type {Array<Number>}
 */
const lightPosition = [0.0, 0.0, 10.0, 1.0];
// const lightPosition = [2.0, 4.0, 2.0, 1.0];

/**
 * View matrix.
 * @type {mat4}
 * @see <a href="/cwdc/downloads/apostila.pdf#page=109">View matrix</a>
 * @see <a href="/cwdc/downloads/PDFs/06_LCG_Transformacoes.pdf">Mudança de Base</a>
 * @see <a href="https://en.wikipedia.org/wiki/Change_of_basis">Change of Basis</a>
 * @see {@link https://learn.microsoft.com/en-us/windows/win32/direct3d9/view-transform View Transform (Direct3D 9)}
 * @see {@link https://www.youtube.com/watch?v=6Xn1l7_HYfU Changes in Obliquity}
 * @see {@link https://www.khanacademy.org/science/cosmology-and-astronomy/earth-history-topic/earth-title-topic/v/milankovitch-cycles-precession-and-obliquity Milankovitch cycles precession and obliquity}
 */
// prettier-ignore
const viewMatrix = mat4.lookAt(
  [],
  eye,
  // at - looking at the origin
  vec3.fromValues(0, 0, 0),
  // up vector - y-axis tilt (obliquity)
  vec3.transformMat4([],vec3.fromValues(0, 1, 0),mat4.fromZRotation([], toRadian(23.44))),
);

/**
 * Canvas aspect ratio: width / heigth.
 * @type {Number}
 */
const aspect = canvas.clientWidth / canvas.clientHeight;

/**
 * Projection matrix.
 * @type {mat4}
 */
const projection = mat4.perspectiveNO([], toRadian(30), aspect, 0.1, 1000);

/**
 * <p>Decomposes vector v into components parallel and perpendicular to w.</p>
 * The projection and perpendicular component are given by:
 * <ul>
 * <li>proj<sub>𝑤</sub>(𝑣) = (𝑣⋅𝑤)/(𝑤⋅𝑤) 𝑤</li>
 * <li>perp<sub>𝑤</sub>(𝑣) = 𝑣 − proj<sub>𝑤</sub>(𝑣)</li>
 * </ul>
 *
 * @param {vec3} v vector to be decomposed.
 * @param {vec3} w vector to decompose upon.
 * @returns {Object<vec3, vec3>} {proj, perp} projection and perpendicular components of v onto w.
 * @see <a href="https://en.wikipedia.org/wiki/Vector_projection">Vector projection</a>
 * @see <a href="https://mathworld.wolfram.com/OrthogonalDecomposition.html">Orthogonal Decomposition</a>
 */
function decomposeVector(v, w) {
  const dp = vec3.dot(v, w);
  const wlen2 = vec3.squaredLength(w);
  const proj = vec3.scale([], w, dp / wlen2);
  const perp = vec3.subtract([], v, proj);
  return { proj, perp };
}

/**
 * <p>Promise for returning an array with all file names in directory './textures'.</p>
 *
 * <p>Since php runs on the server, and javascript on the browser,
 * a php script is invoked asynchronously via ajax, because Javascript doesn't
 * have access to the filesystem.</p>
 *
 * <p>The JavaScript Fetch API provides a modern, promise-based interface for making
 * network requests, such as fetching data from an API.
 * It is designed to replace older methods like XMLHttpRequest and offers a more
 * streamlined way to handle asynchronous operations.</p>
 *
 * The Response object provides methods to parse the response body in various formats,
 * such as json(), text(), blob(), arrayBuffer(), and formData().
 *
 * @type {Promise<Array<String>>}
 * @see <a href="/cwdc/6-php/readFiles.php">files</a>
 * @see {@link https://stackoverflow.com/questions/31274329/get-list-of-filenames-in-folder-with-javascript Get list of filenames in folder with Javascript}
 * @see {@link https://api.jquery.com/jquery.ajax/ jQuery.ajax()}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch Using the Fetch API}
 */
const readFileNames = new Promise((resolve, reject) => {
  if (false) {
    $.ajax({
      type: "GET",
      url: "/cwdc/6-php/readFiles.php",
      data: {
        dir: "/cwdc/13-webgl/extras/textures",
      },
    })
      .done(function (fileNames) {
        resolve(JSON.parse(fileNames));
      })
      .fail(function (jqXHR, textStatus, errorThrown) {
        console.log(
          `[jqResponse: ${JSON.stringify(
            jqXHR,
            null,
            4,
          )}], \n[status: ${textStatus}], \n[error: ${errorThrown}]`,
        );
        console.log("Could not get data");
        reject("Could not get data");
      });
  } else {
    const params = new URLSearchParams();
    params.append("dir", "/cwdc/13-webgl/extras/textures");
    fetch(`/cwdc/6-php/readDirAndFiles.php/dir?${params}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.text();
      })
      .then((data) => {
        resolve(JSON.parse(data));
      })
      .catch((error) => {
        console.error("Error:", error);
        console.log("readFileNames: Could not get data");
      });
  }
});

/**
 * <p>Matrix for taking normals into eye space.</p>
 * Return a matrix to transform normals, so they stay
 * perpendicular to surfaces after a linear transformation.
 * @param {mat4} model model matrix.
 * @param {mat4} view view matrix.
 * @returns {mat3} (𝑀<sup>&#8211;1</sup>)<sup>𝑇</sup> - 3x3 normal matrix (transpose inverse) from the 4x4 modelview matrix.
 * @see <a href="/cwdc/13-webgl/extras/doc/gdc12_lengyel.pdf#page=48">𝑛′=(𝑀<sup>&#8211;1</sup>)<sup>𝑇</sup>⋅𝑛</a>
 */
function makeNormalMatrixElements(model, view) {
  const modelview = mat4.multiply([], view, model);
  return mat3.normalFromMat4([], modelview);
}

/**
 * Translate keydown events to strings.
 * @param {KeyboardEvent} event keyboard event.
 * @return {String | null}
 * @see http://javascript.info/tutorial/keyboard-events
 */
function getChar(event) {
  event = event || window.event;
  const charCode = event.key || String.fromCharCode(event.which);
  return charCode;
}

/**
 * Checks if the given texture file name represents a map.
 * It looks for the substrings "map", "earth", "ndvi" or "ocean"
 * in the file name. The check is case insensitive.
 * @param {String} filename texture fine name.
 * @returns {Boolean} whether the texture represents a map.
 */
function checkForMapTexture(filename) {
  return ["map", "earth", "ndvi", "ocean"].some((str) =>
    filename.toLowerCase().includes(str),
  );
}

/**
 * Cleans the location name by removing
 * the text in parentheses and the parentheses themselves.
 * @param {String} location name of the location.
 * @return {String} cleaned location name.
 */
const cleanLocation = (location) =>
  location.replace(/\(.*?\)/g, "").replace("_", " ");

/**
 * <p>Convert from decimal degrees to degrees, minutes and seconds.</p>
 * The calculation is performed using dp decimal places to avoid numerical errors:
 * <ul>
 * <li>dd = Number(dd.toFixed(dp))</li>
 * <li>dd2dms(50) → 50° 0' 0.00" and not 49° 59' 60.00"</li>
 * <ul>
 *  <li>49.99999999999999 → 50</li>
 * </ul>
 * <li>minutes = (Math.abs(dd) % 1).toFixed(dp) * 60</li>
 * <li>dd2dms(65.35) → 65° 21' 0.00" and not 65° 20' 60.00" </li>
 * <ul>
 *  <li>Math.abs(65.35) % 1 → 0.3499999999999943 </li>
 *  <li>0.35 * 60 = 21 and not 20.99999999999966 </li>
 * </ul>
 * </ul>
 * @param {Number} dd decimal degrees.
 * @param {Boolean} [isLongitude=false] whether the decimal degree represents longitude (true) or latitude (false).
 * @param {Number} [dp=5] number of decimal places to use – default 5 for d, 5 for m, 2 for s.
 * @returns {String} DMS string in the format `D° M' S"`.
 * @see {@link https://www.fcc.gov/media/radio/dms-decimal Decimal degrees to DMS converter}
 */
function dd2dms(dd, isLongitude = false, dp = 5) {
  dd = Number(dd.toFixed(dp));
  const deg = Math.trunc(Math.abs(dd));
  const minutesDecimal = (Math.abs(dd) % 1).toFixed(dp) * 60;
  const min = Math.trunc(minutesDecimal);
  const sec = ((Math.abs(minutesDecimal) % 1) * 60).toFixed(2);

  // determine the cardinal direction
  let hemisphere;
  if (isLongitude) {
    hemisphere = dd < 0 ? "W" : "E";
  } else {
    hemisphere = dd < 0 ? "S" : "N";
  }
  return `${deg}° ${min}' ${sec}" ${hemisphere}`;
}

/**
 * <p>Convert from degrees, minutes and seconds to decimal degrees.</p>
 * @param {Number} degrees degrees.
 * @param {Number} minutes minutes.
 * @param {Number} seconds seconds.
 * @param {String} hemisphere ("S", "N", "E", "W").
 * @returns {Number} decimal degrees.
 */
function dms2dd(degrees, minutes, seconds, hemisphere) {
  hemisphere = hemisphere.toUpperCase();

  let dd = Number(degrees) + Number(minutes) / 60 + Number(seconds) / (60 * 60);

  if (hemisphere == "S" || hemisphere == "W") {
    dd *= -1;
  } // don't do anything for N or E
  return dd;
}

/**
 * Parses a {@link GCS} coordinate either in
 * DMS (degrees, minutes, seconds) or
 * DD (decimal) format
 * and converts it to decimal degrees.
 * <p>Note that only the following characters get here:
 * <ul>
 * for latitude:
 * <ul>
 *  <li>' ° " . - SNsn 0-9</p></li>
 * </ul>
 * for longitude:
 * <ul>
 *  <li>' ° " . - EWew 0-9</p></li>
 * </ul>
 * </ul>
 * The input is then split in substrings starting with a digit, a letter, '.' or '-'
 * <ul>
 *  <li>".34 abs 123 ns" → Array [  ".34", "s", "123", "ns"  ] </li>
 * </ul>
 * @param {String} input DD or DMS string.
 * @returns {Number} latitude or longitude in decimal degrees.
 * @see {@link event:latitudeClipboardEvent}
 * @see {@link event:longitudeClipboardEvent}
 * @see {@link dms2dd}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.split RegExp.prototype[Symbol.split]()}
 * @see {@link https://stackoverflow.com/questions/3559883/javascript-split-regex-question Javascript split regex question}
 */
function parseDMS(input) {
  const parts = input.trim().split(/[^\d\w\.\-]+/);
  switch (parts.length) {
    case 1: // degrees only
      return Number(parts[0]);
    case 2: // degrees + hemisphere
      if (!isCardinalDirection(parts[1])) break;
      return dms2dd(parts[0], 0, 0, parts[1]);
    case 3: // degrees + minutes + hemisphere
      if (!isCardinalDirection(parts[2])) break;
      return dms2dd(parts[0], parts[1], 0, parts[2]);
    case 4: // degrees + minutes + seconds + hemisphere
      if (!isCardinalDirection(parts[3])) break;
      return dms2dd(parts[0], parts[1], parts[2], parts[3]);
    default:
      break;
  }
  return null;
}

/**
 * <p>Calculates the total distance along a rhumb line (loxodrome)
 * between two points on an ellipsoid by
 * using the WGS84 model parameters for precision.</p>
 * Switching from a WGS84 ellipsoid model to a simple sphere changes calculated surface distances
 * by up to 0.5% (~56 parts per 10,000),
 * creating regional overestimations or underestimations
 * depending on the azimuth and latitude range.
 *
 * <pre>
 *    // London to New York
 *    const [lat1, lon1] = [51.5074, -0.1278]; // London
 *    const [lat2, lon2] = [40.7128, -74.006]; // New York
 *
 *    const distance = calculateLoxodromeDistanceWGS84(lat1, lon1, lat2, lon2);
 *    console.log(`Loxodromic distance: ${distance.toFixed(1)} km`);
 *
 *    ----------------------------------------
 *    Loxodromic course: 258.08°
 *    Isometric Latitude: -0.272161435475466
 *    Loxodromic distance: 5809.8 km
 * </pre>
 *
 * @param {number} lat1 - latitude of starting point in degrees.
 * @param {number} lon1 - longitude of starting point in degrees.
 * @param {number} lat2 - latitude of destination point in degrees.
 * @param {number} lon2 - longitude of destination point in degrees.
 * @param {number} [R=earthMajorAxis] - earth semi-major axis in kilometers.
 * @returns {number} distance along the rhumb line in kilometers.
 * @see {@link https://en.wikipedia.org/wiki/World_Geodetic_System World Geodetic System}
 * @see {@link https://www.nist.gov/glossary-term/34691 National Institute of Standards and Technology}
 * @see {@link https://gnssdecoded.com/wgs-84-world-geodetic-system/ WGS 84 Explained: World Geodetic System 1984}
 * @see {@link https://arxiv.org/pdf/2212.05818 On auxiliary latitudes}
 */
function calculateLoxodromeDistanceWGS84(
  lat1,
  lon1,
  lat2,
  lon2,
  R = earthMajorAxis,
) {
  // WGS84 Constants
  const a = R; // semi-major axis in kilometers
  const WGS84_ECC = ecc * ecc; // first eccentricity squared

  // Transform geodetic latitudes to isometric latitudes
  const dPsi = diffMercator(lat1, lat2, true);

  // Convert inputs to radians
  const phi1 = toRadian(lat1);
  const phi2 = toRadian(lat2);
  const dPhi = phi2 - phi1;

  // Handle crossing the International Date Line
  const dLon = antimeridianCrossing(toRadian(lon2 - lon1));

  // Calculate heading/bearing angle
  const bearingRad = Math.atan2(dLon, dPsi);

  // Calculate the mean radius of curvature along the meridian (M_m)
  // This accounts for the flattening of the Earth along your specific latitude span
  const phiMean = (phi1 + phi2) / 2.0;
  const sinPhiMean = Math.sin(phiMean);
  const tempNode = 1.0 - WGS84_ECC * sinPhiMean * sinPhiMean;
  const radiusMeridian = (a * (1.0 - WGS84_ECC)) / Math.pow(tempNode, 1.5);

  let distance = 0.0;

  // Case 1: Traveling due East or West along a parallel (constant latitude)
  if (isZero(Math.abs(dPhi))) {
    // Calculate radius of parallel at this latitude
    const radiusParallel = (a * Math.cos(phi1)) / Math.sqrt(tempNode);
    distance = radiusParallel * Math.abs(dLon);
  }
  // Case 2: Standard rhumb-line tracking north/south/diagonally
  else {
    distance = (dPhi * radiusMeridian) / Math.cos(bearingRad);
  }

  return Math.abs(distance);
}

/**
 * <p>Return the northing and global differences at the given location between
 * Mercator ({@link https://epsg.io/3395 EPSG:3395}) and Pseudo-Mercator ({@link https://epsg.io/3857 EPSG:3857}) projections.</p>
 * Pseudo-Mercator is a projected coordinate system used for rendering maps in
 * {@link https://www.google.com/maps Google Maps}, {@link https://www.openstreetmap.org OpenStreetMap}, etc.
 * <p>However, it is not a recognised geodetic system and uses spherical development of ellipsoidal coordinates.
 * Relative to WGS 84 / World Mercator (CRS code 3395) gives errors of 0.7 percent in scale and
 * differences in northing of up to 43km in the map (21km on the ground).</p>
 * @param {String} city location.
 * @returns {Array<Number>} northing and ground differences in kilometers.
 * @see {@link https://www.ngs.noaa.gov/NCAT/ NGS Coordinate Conversion and Transformation Tool (NCAT)}
 * @see {@link https://coordinatemapper.com/ CoordinateMapper}
 */
function northingDifference(city) {
  const loc = gpsCoordinates[city];
  const { latitude: lat, longitude: lon } = loc;
  const rlat = toRadian(lat);
  const psi1 = toMercator(rlat, true);
  const psi2 = toMercator(rlat);
  const N_ellipsoid = earthMajorAxis * psi1;
  const N_sphere = earthMajorAxis * psi2;
  const nshift = Math.abs(N_ellipsoid - N_sphere);

  const latGlobe = toDegrees(toSpherical(psi1));
  const locGlobe = { latitude: latGlobe, longitude: lon };
  const gshift = haversine(loc, locGlobe).km;
  return [nshift, gshift];
}

/**
 * <p>Updates the label (latitude, longitude, meridional parts and northing differences)
 * to the information of the given {@link gpsCoordinates location}.</p>
 * The label is updated in the element with attribute `for="equator"`:
 * <ul>
 * <li>sec(lat) is the secant of the latitude, which is the reciprocal
 * of the cosine of the latitude.</li>
 * <li>mp(lat) is the meridional part, which is the distance in minutes of longitude
 * from the equator to a given latitude on a Mercator chart.</li>
 * </ul>
 * @param {String} location name of the location.
 * @param {String} unit "km", "mi", "nm", "all"
 */
function labelForLocation(location, unit) {
  const gps = gpsCoordinates[location];
  const rio = gpsCoordinates["Rio"];
  const { latitude: latp, longitude: lonp } = previousLocation;
  const { latitude: lat, longitude: lon } = gps;

  const { bearing: bp, mp2: meridionalParts } = getAzimuthAndLoxodromeDistance(
    latp,
    lonp,
    lat,
    lon,
  );
  const [ndiff, gdiff] = northingDifference(location);
  const drio = haversine(rio, gps).km;
  const distancep = haversine(previousLocation, gps).km;
  const { bearing: brio, distance: ldrio } = bearingAngleAndDistance(rio, gps);
  const loxDistanceSph = calculateLoxodromeDistance(lat, lon, latp, lonp);
  const loxDistanceWGS84 = calculateLoxodromeDistanceWGS84(
    lat,
    lon,
    latp,
    lonp,
  );
  const loxDistanceCyl = calculateLoxodromeDistanceCyl(lat, lon, latp, lonp);
  const badCyl = bearingAngleAndDistanceCyl(previousLocation, gps);
  const clocation = cleanLocation(location);
  const plocation = cleanLocation(cities.previous);

  /**
   * Format a distance according to a given unit.
   * @param {Number} value distance.
   * @param {String} unit "km", "mi", "nm", "all"
   * @returns {String} distance in unit.
   * @global
   */
  function fmtDistance(value, unit = "all") {
    switch (unit) {
      case "km":
      case "0":
        return fmtkm.format(value);
      case "mi":
      case "1":
        return fmtmi.format(toMiles(value));
      case "nm":
      case "2":
        return `${fmtnm.format(toNauticalMiles(value))} nmi`;
      default:
        return `
                ${fmtkm.format(value)}
                (${fmtmi.format(toMiles(value))})
                (${fmtnm.format(toNauticalMiles(value))} nmi)`;
    }
  }

  element.latitude.value = dd2dms(lat);
  element.longitude.value = dd2dms(lon, true);

  document.querySelector('label[for="equator"]').innerHTML =
    `<i>${clocation}</i>
         (lat: ${lat.toFixed(5)}°, lon: ${lon.toFixed(5)}°)`;

  element.locinfo.innerHTML = `mp(lat): ${meridionalParts.toFixed(2)},
          ndiff: ${ndiff.toFixed(2)} km,
          gdiff: ${gdiff.toFixed(2)} km
    <br>Rio &rarr; ${clocation}:
          ${fmtDistance(drio, unit)},
          AZ: ${fmtdeg.format(brio)}
    <br>Rio ↛ ${clocation} along loxodrome:
          ${fmtDistance(ldrio, unit)}
    <br>${plocation} &rarr; ${clocation}:
          ${fmtDistance(distancep, unit)},
          AZ: ${fmtdeg.format(bp)}
    <br>${plocation} ↛ ${clocation} along loxodrome:
          ${fmtDistance(loxDistanceSph, unit)}
    <br>${plocation} ↛ ${clocation} along WGS84:
          ${fmtDistance(loxDistanceWGS84, unit)}
    <br>Loxodrome on the chart (cylinder):
          ${fmtDistance(loxDistanceCyl, unit)},
          AZ: ${fmtdeg.format(badCyl.bearing)}`;
}

/**
 * Sets a description for the given country:
 * its name in element #ncountry and
 * number of cities in element #nsites.
 * @param {String} country name of the country.
 * @return {String} description of the country.
 */
function setCountryDescription(country) {
  let c = country;
  switch (country) {
    case "☠":
      c = "Caribbean";
      break;
    case "⚔":
      c = "World War II";
      break;
    case "✝":
      c = "Crusades";
      break;
    case "☢":
      c = "Radiation Sources";
      break;
    case "🧪":
      c = "National Laboratories";
      break;
    case "⛵":
      c = "Age of Discovery";
      break;
    case "⚓":
      c = "Columbu's Voyages";
      break;
    case "🏆":
      c = "Nobel Prize Winners";
      break;
    case "🐇":
      c = "Bad Bunny's America";
      break;
    case "🔬":
      c = "STEM Members";
      break;
    case "🎶":
      c = "Music";
      break;
    case "🔎":
      c = "Search";
      break;
    case "":
      c = "the world";
      break;
  }
  const ncountry = document.querySelector("#ncountry");
  ncountry.innerHTML = c;
  ncountry.style.color = colorTable.tl;
  const nsites = document.querySelector("#nsites");
  nsites.innerHTML =
    c === "Search" ? `${searchResult.length}` : `${cities.country.length}`;
  nsites.style.color = colorTable.tl;
}

/**
 * Updates the label of the timeline to the given date.
 * @param {Number} dat date.
 */
function labelForTimeline(dat) {
  dat = Math.max(dat, element.timeline.min);
  dat = Math.min(dat, element.timeline.max);
  // element.lblTimeline.style.color = dat < 0 ? "gold" : "red";
  dat = `${Math.abs(dat)} ${dat < 0 ? "BC" : "AD"}`;
  element.lblTimeline.innerHTML = `Timeline: ${dat}`;
  setCountryDescription(country);
}

/**
 * <p>Returns the closest site to the given {@link GCS} position (latitude, longitude).</p>
 * An exaustive search is performed by iterating over all the sites
 * and calculating the distance to each site using the {@link haversine haversine formula}.
 * The site with the smallest distance is returned as the closest site.
 * <p>Note that the "Unknown" site is skipped in the search.</p>
 * <pre>
 *  let minDist = Infinity;
 *  for (const site of cities.current) {
 *    if (site !== "Unknown") {
 *      // Skip Unknown elements
 *      const distance = haversine(position, gpsCoordinates[site]).m;
 *      if (distance < minDist) {
 *        closest = site;
 *        minDist = distance;
 *      }
 *    }
 *  }
 *  return minDist;
 * </pre>
 * <p>Alternatively, the closest site could be found using the
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce reduce} method of arrays.</p>
 * @param {GCS} position GCS coordinates.
 * @return {Object<site:String, distance:Number>} closest site name and distance.
 * @see {@link haversine haversine formula}
 * @see {@link https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce Array.prototype.reduce()}
 */
function closestSite(position) {
  let closest = "";

  const minDistance = cities.current.reduce((minDist, site) => {
    if (site !== "Unknown") {
      // Skip Unknown elements
      const distance = haversine(position, gpsCoordinates[site]).m;
      if (distance < minDist) {
        closest = site;
        minDist = distance;
      }
    }
    return minDist; // minimum distance found so far (accumulator)
  }, Infinity);

  return { site: closest, distance: minDistance };
}

/**
 * <p>Creates a JSON file with the GPS coordinates
 * of the cities sorted by {@link cities date} or
 * {@link cities longitude}.</p>
 * The JSON file will have the following format:
 * <pre>
 *  {
 *    "Thermopylae": {
 *    "country": "Greece",
 *    "remarkable": [
 *       "Battle of Thermopylae, 8 September 480 BC"
 *    ],
 *    "latitude": 38.7999968,
 *    "longitude": 22.5333312
 *  },
 *  ...
 * </pre>
 * @param {String} filename name of the JSON file to be created.
 * @see {@link https://www.w3schools.com/js/js_json_intro.asp JavaScript JSON}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON JSON}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/blob blob: URLs}
 */
function saveLocations(filename) {
  const locations = {};
  for (const c of cities.current) {
    locations[c] = gpsCoordinates[c];
  }
  const json = JSON.stringify(locations, null, 2);
  // save the JSON file
  const dataURL = window.URL.createObjectURL(
    new Blob([json], { type: "application/json" }),
  );

  const link = document.createElement("a");
  link.href = dataURL;
  link.download = filename;

  document.body.appendChild(link); // Append to body to make it clickable
  link.click();
  document.body.removeChild(link); // Clean up the temporary link
  window.URL.revokeObjectURL(dataURL); // Release the object URL
}

/**
 * <p>Convert from {@link GCS}
 * (longitude, latitude) to screen coordinates.</p>
 * This function uses the {@link project WebGL projection}
 * to convert the geographic coordinates to screen coordinates (pixels).
 * <ul>
 *  <li>The projection can be either cylindrical, conical, spherical or Mercator.</li>
 *  <li>The spherical projection is used for a globe,
 *  while the Mercator projection is used for a map.</li>
 * </ul>
 * @param {GCS} location gcs coordinates.
 * @param {Boolean} [mercatorProjection=false] whether to use Mercator projection.
 * @returns {Object} Coordinates object - set of coordinates associated to the given location.
 * @property {Array<{x:Number,y:Number}>} Coordinates.screen - screen coordinates.
 * @property {vec3} Coordinates.cartesian - cartesian coordinates.
 * @property {Object<{s:Number,t:Number}>} Coordinates.uv - spherical coordinates in UV space.
 * @property {Array<Number>} Coordinates.viewport - viewport dimensions.
 */
function gcs2Screen(location, mercatorProjection = false) {
  // Convert geographic coordinates to UV coordinates
  // and then to screen coordinates.
  // The UV coordinates are in the range [0, 1].
  const uv = gcs2UV(location);
  let pt;
  if (isCylinder()) {
    pt = cylindrical2Cartesian(...UV2Cylindrical(uv, mercator));
  } else if (isCone()) {
    pt = conical2Cartesian(...UV2Conical(uv, mercator));
  } else {
    pt = spherical2Cartesian(...UV2Spherical(uv), globeRadius);
  }
  if (mercatorProjection) {
    // mercator projection
    uv.t = spherical2Mercator(uv.s, uv.t).y;
  }
  const viewport = gl.getParameter(gl.VIEWPORT);
  const [x, y] = project(
    [],
    pt,
    getModelMatrix(),
    viewMatrix,
    projection,
    viewport,
  );
  return {
    screen: [x, y],
    cartesian: pt,
    uv: uv,
    viewport: viewport,
  };
}

/**
 * <p>Performs a binary search on a sorted array to find the index
 * of a target in O(log(n)).</p>
 * @param {Array} arr the sorted array to search.
 * @param {String|Number} target the value to search for.
 * @returns {Number} the index of the target value or -1, if not found.
 * @see {@link https://en.wikipedia.org/wiki/Binary_search Binary search}
 */
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    // Calculate the middle index, using Math.floor to handle even/odd lengths
    let mid = Math.floor((left + right) / 2);

    // Check if the target is found at the middle
    if (arr[mid] === target) {
      return mid;
    }

    // If target is greater than the middle element, ignore the left half
    if (arr[mid] < target) {
      left = mid + 1;
    }
    // If target is less than the middle element, ignore the right half
    else {
      right = mid - 1;
    }
  }

  // If the loop finishes without finding the target, it's not in the array
  return -1;
}

/**
 * <p>Returns the index of the first element in a sorted array
 * that is greater or equal to a given target in O(log(n)).</p>
 * If all elements are smaller than the target, then returns the array's length.
 * <ul>
 *  <li>lowerBound([2, 3, 7, 10, 11, 11, 25], 9) → 3 </li>
 *  <li>lowerBound([2, 3, 7, 10, 11, 11, 25], 11) → 4 </li>
 *  <li>lowerBound([2, 3, 7, 10, 11, 11, 25], 100) → 7 </li>
 * </ul>
 * @param {Array} arr the sorted array to search.
 * @param {String|Number} target the value to search for.
 * @returns {Number} first index of a value ≥ target or array's length.
 * @see {@link https://www.geeksforgeeks.org/dsa/implement-lower-bound/ Lower Bound}
 * @see {@link https://stackoverflow.com/questions/6553970/find-the-first-element-in-a-sorted-array-that-is-greater-than-the-target Find the first element in a sorted array that is greater than the target}
 */
function lowerBound(arr, target) {
  let low = 0;
  let high = arr.length; // length to allow "not found" to return arr.length

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] >= target) {
      // mid is >= target, the first such element is either mid or to its left
      high = mid;
    } else {
      // mid is < target, the first such element must be to its right
      low = mid + 1;
    }
  }
  return low; // the index of the first element >= target
}

/**
 * <p>Returns the index of the first element in an array
 * that is greater or equal to a given target in O(n).</p>
 * If all elements are smaller than the target, then returns the array's length.
 * @param {Array} arr the sorted array to search.
 * @param {String|Number} target the value to search for.
 * @returns {Number} first index of a value ≥ target or array's length.
 * @see {@link https://www.geeksforgeeks.org/dsa/implement-lower-bound/ Lower Bound}
 */
function lowerBoundLinear(arr, target) {
  for (const [index, value] of arr.entries()) {
    if (value >= target) {
      return index;
    }
  }
  return arr.length;
}

/**
 * Returns the next location starting at {@link currentLocation}.
 * @param {Number} inc increment (-1, 0 or 1).
 * @param {Number} initialLocation initial location index.
 * @param {String} filter set of locations to look for.
 * @returns {Number} index of next location.
 */
function nextLocation(inc, initialLocation, filter = "") {
  let cl = initialLocation;
  if (inc === 0) return cl;

  do {
    cl = mod(cl + inc, cities.current.length);
  } while (
    filter &&
    cl != initialLocation &&
    !gpsCoordinates[cities.current[cl]].country.includes(filter)
  );
  return cl;
}

/**
 * <p>Get cylinder parameters for plotting the current location on the cylinder.</p>
 * @param {Boolean} [merc=mercator] whether to use Mercator projection.
 * @returns {Object<r:Number, height:Number>} radius and height of the cylinder.
 */
function getCylinderParameters(merc = mercator) {
  const r = merc ? 3 / 8 : 9 / 16;
  const length = 2 * Math.PI * r;
  const height = merc ? length : length / 2;
  return { r, height };
}

/**
 * <p>Get cone parameters for plotting the current location on the cone.</p>
 * @returns {Object<r:Number, height:Number>} radius and height of the cone.
 */
function getConeParameters() {
  return { r: 1, height: 2 };
}

/**
 * <p>Closure for keydown events.</p>
 * Chooses a {@link theModel model} and which {@link axis} to rotate around.<br>
 * The {@link numSubdivisions subdivision level} is {@link maxSubdivisions limited}
 * for a chosen subdivision polyhedron.<br>
 * When a new texture is selected, triggers callback {@link image} load event.
 * @param {KeyboardEvent} event keyboard event.
 * @function
 * @return {key_event} callback for handling a keyboard event.
 */
const handleKeyPress = ((event) => {
  const kbd = document.getElementById("kbd");
  const pause = document.getElementById("pause");
  const tipsize = getComputedStyle(document.documentElement).getPropertyValue(
    "--tipsize",
  );
  let zoomfactor = 0.7;
  let gscale = 1;
  let subPoly = 0;
  let tri;
  let animationID = null;
  let n, inc;
  /**
   * <p>Model matrix for rotating the model towards the camera
   * around the {@link forwardVector forward vector}.</p>
   * Used only for displaying a location at the center of the globe.
   @type {mat4}
   @global
   @see {@link modelMatrix}
  */
  const modelM = mat4.identity([]);
  /**
   * <p>Rotation matrix for rotating the model towards the camera.</p>
   * @type {mat4}
   * @global
   */
  const rotationMatrix = mat4.create();
  /**
   * <p>Current forward vector (0,0,1) or (-90°,0°) in {@link GCS} coordinates,
   * which corresponds to the z-axis in the intrinsic frame and where the
   * phong {@link lightPosition highlight position} is set on the globe.</p>
   * Each time the model is {@link rotationMatrix rotated} towards the {@link eye camera},
   * this vector is updated to its new position in the extrinsic frame.
   * @type {vec3}
   * @global
   */
  const forwardVector = vec3.fromValues(0, 0, 1);
  const poly = {
    d: 0,
    i: 1,
    o: 2,
    w: 3,
  };

  /**
   * Maps unit type for unit ids.
   * @type {Object<Number,String>}
   */
  const unitId = {
    0: "km",
    1: "mi",
    2: "nm",
  };

  /**
   * <p>Update the {@link currentLocation current} and {@link previousLocation previous} locations
   * and set the position on the globe or map.</p>
   * <p>The previous location is updated only if it has not been set in the
   * {@link event:pointerup-theCanvas canvas} or {@link event:pointerdown-textimg textimg}
   * listeners for pointer clicks.</p>
   * Some models, (such as spheres and cylinders) with a texture that represents a map,
   * are rotated towards the camera when the tooltip is on.
   * @param {Number} inc increment to change the current location.
   * @param {Boolean} [fix=true] whether to call {@link setYUp}.
   * @param {Boolean} [prev=true] whether to update {@link previousLocation}.
   * @global
   */
  function updateLocation(inc, fix = true, prev = true) {
    if (axis === "q") axis = " "; // current meridian will be lost
    const cl = nextLocation(
      inc,
      cities.current.indexOf(currentLocation),
      country,
    );
    // a sphere, a cylinder a cone or a subdivision sphere
    const modelsToRotate = [1, 3, 5, 13];

    if (previousLocation.country !== "previous") {
      if (prev) {
        previousLocation = structuredClone(gpsCoordinates[currentLocation]);
        cities.previous = currentLocation;
      }
    } else {
      // previous location has been set in any of the two listeners for pointer clicks
      previousLocation.country = "";
    }

    currentLocation = cities.current[cl];

    setPosition(currentLocation);
    selector.equator = true;
    element.equator.checked = selector.equator;
    labelForLocation(currentLocation, unit);

    const dat = element.byDate.checked
      ? cities.timeline[cl]
      : cities.nameToDate[currentLocation];

    element.timeline.value = dat;
    labelForTimeline(dat);

    const location = gpsCoordinates[currentLocation];
    const coordinates = gcs2Screen(location, mercator);

    let [x, y] = coordinates.screen;
    const pt = coordinates.cartesian;
    const uv = coordinates.uv;
    const viewport = coordinates.viewport;

    // the model should be rotated
    const rotateModel = modelsToRotate.includes(+element.models.value);
    if (rotateModel) {
      rotateModelTowardsCamera(rotationMatrix, pt, forwardVector);
      // update forward vector
      vec3.copy(forwardVector, pt);
      mat4.multiply(modelM, modelM, rotationMatrix);

      if (fix) {
        const rotY = setYUp([], modelM, forwardVector);
        mat4.multiply(modelM, modelM, rotY);
      }

      rotator.setViewMatrix(modelM);
      [x, y] = project([], pt, modelM, viewMatrix, projection, viewport);
    }

    // call draw() first and then display the tooltip
    // so the remarkable list size was already updated
    // if the bearing angle was added to it
    animate();

    // tooltip is on and texture is a map
    if (rotateModel && selector.tooltip && isMap) {
      // current location properties
      const country = location.country || "";
      const remarkable = location.remarkable || [];

      y = viewport[3] - y;
      const tmg = parseFloat(getComputedStyle(canvas).marginTop) + 5;
      const lmg = parseFloat(getComputedStyle(canvas).marginLeft);
      canvastip.style.top = `${y}px`;
      canvastip.style.left = `${x}px`;
      canvastip.innerHTML = `${currentLocation}, ${country}<br>${remarkable.join(
        "<br>",
      )}`;
      canvastip.style.display = "block";
      const outH = canvastip.offsetTop + canvastip.offsetHeight - viewport[3];
      const outW = canvastip.offsetLeft + canvastip.offsetWidth - viewport[2];
      const posy = outH > 0 ? y - outH + tmg : y + tmg;
      const posx = outW > 0 ? x - outW : x + lmg;

      canvastip.style.top = `${posy}px`;
      canvastip.style.left = `${posx}px`;

      // on the map
      x = Math.floor(uv.s * textimg.width);
      y = Math.floor(uv.t * textimg.height);
      y = textimg.height - y;
      element.tooltip.style.top = `${y + 5}px`;
      element.tooltip.style.left = `${x + 5}px`;
      element.tooltip.innerHTML = `${cleanLocation(currentLocation)}`;
      element.tooltip.style.display = "block";
    } else {
      element.tooltip.style.display = "none";
      canvastip.style.display = "none";
    }
  }

  /**
   * Zoom in/out the tooltip size by changing the CSS variable --tipsize
   * @param {Number} scale scale factor.
   * @global
   */
  function setTipSize(scale) {
    document.documentElement.style.setProperty(
      "--tipsize",
      `${tipsize * scale}`,
    );
  }

  /**
   * <p>Handler for keydown events.</p>
   * @param {KeyboardEvent} event keyboard event.
   * @callback key_event callback to handle a key pressed.
   */
  return (event) => {
    const ch = getChar(event);
    switch (ch) {
      case "m":
      case "M":
        inc = ch == "m" ? 1 : -1;
        globeRadius = 1;
        numSubdivisions = mod(numSubdivisions + inc, maxSubdivisions + 1);
        gscale = mscale = 1;
        if (numSubdivisions == 0) {
          element.models.value = (subPoly + 9).toString();
        } else {
          element.models.value = "13";
        }
        theModel = createModel({ poly: subPoly });

        tri = theModel.ntri(numSubdivisions);
        kbd.innerHTML = `
          (${theModel.name}
          level ${theModel.level(tri)} →
          ${tri} triangles):`;
        setPosition(currentLocation);
        displayLocations();
        break;
      case " ":
        selector.paused = !selector.paused;
        pause.checked = selector.paused;
        if (axis === " ") axis = "y";
        if (!selector.paused) document.getElementById(axis).checked = true;
        animate();
        return;
      case "l":
        selector.lines = !selector.lines;
        if (!selector.lines) selector.texture = true;
        element.mesh.checked = selector.lines;
        element.texture.checked = selector.texture;
        break;
      case "L":
        selector.locations = !selector.locations;
        element.locations.checked = selector.locations;
        break;
      case "k":
        selector.texture = !selector.texture;
        if (!selector.texture) selector.lines = true;
        element.texture.checked = selector.texture;
        element.mesh.checked = selector.lines;
        break;
      case "A":
        if (selector.paused) {
          if (animationID) {
            clearInterval(animationID);
            animationID = null;
            audio.pause();
            audio.currentTime = 0;
            element.animation.style.background = "lightsteelblue";
            element.animation.textContent = "Play";
          } else {
            element.animation.textContent = "Stop";
            element.animation.style.background = "goldenrod";
            animationID = startAnimation();
          }
        }
        break;
      case "a":
        selector.axes = !selector.axes;
        element.axes.checked = selector.axes;
        break;
      case "x":
      case "y":
      case "z":
      case "q":
        axis = ch;
        canvas.style.cursor = "crosshair";
        if (axis == "q") {
          canvas.style.cursor = "wait";
          if (isTouchDevice()) {
            updateCurrentMeridian(...phongHighlight);
          } else {
            updateCurrentMeridian(cursorPosition.x, cursorPosition.y);
          }
        }
        selector.paused = false;
        document.getElementById(axis).checked = true;
        animate();
        break;
      case "0":
      case "1":
      case "2":
        unit = ch;
        labelForLocation(currentLocation, unit);
        document.getElementById([unitId[unit]]).checked = true;
        break;
      case "I":
        selector.intrinsic = true;
        document.getElementById("intrinsic").checked = true;
        animate();
        break;
      case "e":
        selector.intrinsic = false;
        document.getElementById("extrinsic").checked = true;
        animate();
        break;
      case "E":
        selector.equator = !selector.equator;
        element.equator.checked = selector.equator;
        animate();
        break;
      case "Z":
        gscale = mscale = 1;
        globeRadius = sphereRadius;
        element.models.value = "5";
        n = numSubdivisions;
        numSubdivisions = 1;
        theModel = createModel({
          shape: uvSphereND(globeRadius, 48, 24),
          name: "spherend",
        });
        numSubdivisions = n;
        setPosition(currentLocation);
        displayLocations();
        break;
      case "s":
        gscale = mscale = 1.3;
        globeRadius = sphereRadius;
        element.models.value = "5";
        theModel = createModel({
          shape: selector.hws
            ? uvSphere(globeRadius, 48, 24)
            : getModelData(new THREE.SphereGeometry(globeRadius, 48, 24)),
          name: "sphere",
        });
        setTipSize(mscale);
        setPosition(currentLocation);
        displayLocations();
        break;
      case "S":
        // subdivision sphere
        gscale = mscale = 1;
        globeRadius = 1;
        element.models.value = "13";
        numSubdivisions = maxSubdivisions;
        theModel = createModel({ poly: subPoly });
        tri = theModel.ntri(numSubdivisions);
        kbd.innerHTML = `
          (${theModel.name}
          level ${theModel.level(tri)} →
          ${tri} triangles):`;
        setTipSize(mscale);
        setPosition(currentLocation);
        displayLocations();
        break;
      case "T":
        // (2,3)-torus knot (trefoil knot).
        // The genus of a torus knot is (p−1)(q−1)/2.
        gscale = mscale = 0.6;
        element.models.value = "8";
        theModel = createModel({
          shape: getModelData(new THREE.TorusKnotGeometry(1, 0.4, 128, 16)),
          name: "torusknot",
          chi: 1,
        });
        break;
      case "t":
        gscale = mscale = 1;
        element.models.value = "7";
        theModel = createModel({
          shape: selector.hws
            ? uvTorus(1, 0.5, 30, 30)
            : getModelData(new THREE.TorusGeometry(0.75, 0.25, 30, 30)),
          name: "torus",
          chi: 0,
        });
        break;
      case "u":
        // capsule from threejs
        gscale = mscale = 1.2;
        element.models.value = "0";
        theModel = createModel({
          shape: getModelData(new THREE.CapsuleGeometry(0.5, 0.5, 10, 20)),
          name: "capsule",
        });
        break;
      case "c":
        gscale = mscale = 1;
        element.models.value = "3";
        let { r, height } = getCylinderParameters(mercator);
        if (noTexture && !mercator) {
          height += 0.02 * r;
        }
        theModel = createModel({
          shape: selector.hws
            ? uvCylinder(r, height, 30, 5, false, false)
            : getModelData(
                new THREE.CylinderGeometry(
                  r,
                  r,
                  height,
                  30,
                  5,
                  false,
                  -Math.PI / 2,
                ),
              ),
          name: "cylinder",
        });
        setPosition(currentLocation);
        displayLocations();
        break;
      case "C":
        gscale = mscale = 0.8;
        element.models.value = "1";
        const { r: rd, height: ht } = getConeParameters();
        theModel = createModel({
          shape: selector.hws
            ? uvCone(rd, ht, 30, 5, false)
            : getModelData(
                new THREE.ConeGeometry(rd, ht, 30, 5, false, -Math.PI / 2),
              ),
          name: "cone",
        });
        setPosition(currentLocation);
        displayLocations();
        break;
      case "v":
        gscale = mscale = 0.6;
        element.models.value = "2";
        theModel = createModel({
          shape: selector.hws
            ? cube(2)
            : getModelData(new THREE.BoxGeometry(2, 2, 2)),
          name: "cube",
        });
        break;
      case "p":
        // teapot - this is NOT a manifold model - it is a model with borders!
        gscale = mscale = selector.hws ? 0.09 : 0.7;
        element.models.value = "6";
        theModel = createModel({
          shape: selector.hws
            ? teapotModel
            : getModelData(
                new TeapotGeometry(1, 10, true, true, true, true, true),
              ),
          name: "teapot",
          chi: null,
        });
        break;
      case "d":
      case "i":
      case "o":
      case "w":
        gscale = mscale = 1;
        subPoly = poly[ch];
        numSubdivisions = 0;
        element.models.value = (subPoly + 9).toString();
        theModel = createModel({ poly: subPoly });
        kbd.innerHTML = ":";
        break;
      case "r":
        gscale = mscale = 1.0;
        element.models.value = "4";
        const segments = 30;
        theModel = createModel({
          shape: selector.hws
            ? ring(0.3, 1.0, segments)
            : getModelData(
                new THREE.RingGeometry(0.3, 1.0, segments, 1, 0, 2 * Math.PI),
              ),
          name: "ring",
          chi: segments,
        });
        break;
      case "n":
      case "N":
        const incr = ch == "n" ? 1 : -1;
        textureCnt = mod(textureCnt + incr, imageFilename.length);
        selectTexture(false);
        return;
      case "f":
        fixuv = !fixuv;
        // reload texture with or without fixing
        image.src = `./textures/${imageFilename[textureCnt]}`;
        element.fix_uv.checked = fixuv;
        setUVfix();
        break;
      case "K":
        mercator = !mercator;
        element.merc.checked = mercator;
      case "F":
        loxodrome = !loxodrome;
        element.loxodrome.checked = loxodrome;
        setPosition(currentLocation);
        break;
      case "b":
        culling = !culling;
        if (culling) gl.enable(gl.CULL_FACE);
        else gl.disable(gl.CULL_FACE);
        element.cull.checked = culling;
        break;
      case "ArrowUp":
        mscale *= zoomfactor;
        mscale = Math.max(gscale * 0.1, mscale);
        setTipSize(mscale);
        updateLocation(0, true, false);
        break;
      case "ArrowDown":
        mscale /= zoomfactor;
        mscale = Math.min(gscale * 3, mscale);
        setTipSize(mscale);
        updateLocation(0, true, false);
        break;
      case "Meta":
      case "Alt":
        selector.hws = !selector.hws;
        element.hws.checked = selector.hws;
        break;
      case "W":
        selector.cities = !selector.cities;
        element.byDate.checked = selector.cities;
        cities.current = getCitiesSelector();
        break;
      case "X":
        const date = +element.timeline.value;

        // search for the date in the timeline
        // cities.timeline is sorted in ascending order, so we can use binary search
        const index = lowerBound(cities.timeline, date); // or lowerBoundLinear(cities.timeline, date);
        cities.current = cities.byDate;
        currentLocation = cities.current[index];
        labelForTimeline(cities.timeline[index]);
        updateLocation(0);
        cities.current = getCitiesSelector();
        break;
      case "R":
        currentLocation = "Rio";
      case "U":
        if (ch === "U") currentLocation = "Unknown";
      case "O":
        mat4.identity(modelMatrix);
        rotator.setViewMatrix(modelMatrix);
        mat4.identity(modelM); // model matrix
        vec3.set(forwardVector, 0, 0, 1); // phong highlight
        mscale = gscale;
        updateLocation(0, true, false);
        break;
      case "J":
        currentLocation = closestSite(gpsCoordinates["Unknown"]).site;
      case "j":
        updateLocation(0, true, false);
        break;
      case "g":
      case "ArrowRight":
        updateLocation(1);
        break;
      case "G":
      case "ArrowLeft":
        updateLocation(-1);
        break;
      case "D":
        toBlob(canvas).then((blob) => {
          saveWebGLCanvasAsPNG(
            blob,
            `WebGL_Globe-${canvas.width}x${canvas.height}.png`,
          );
        });
        return;
      case "P":
        const [w, h] = [canvasimg.width * 3, canvasimg.height * 3];
        const offscreen = new OffscreenCanvas(w, h);
        chartBackground(offscreen);
        drawLinesOnImage(offscreen, false);
        if (selector.locations && isMap) drawLocationsOnImage(offscreen);
        offscreen
          .convertToBlob()
          .then((blob) => saveWebGLCanvasAsPNG(blob, `Chart-${w}x${h}.png`));
        return;
      case "V":
        saveLocations("savedLocations.json");
        return;
      case "B":
      case "H":
        const sign = ch == "H" ? -1 : 1;
        const rotF = rotateGlobeAroundAxis(
          [],
          (sign * Math.PI) / 6,
          forwardVector,
        );
        mat4.multiply(modelM, modelM, rotF);
        updateLocation(0, false, false);
        break;
      case "Q":
        const rotY = setYUp([], modelM, forwardVector);
        mat4.multiply(modelM, modelM, rotY);
        updateLocation(0);
        break;
      case "h":
        selector.tooltip = !selector.tooltip;
        element.tip.checked = selector.tooltip;
        if (!selector.tooltip) {
          element.tooltip.style.display = "none";
          canvastip.style.display = "none";
        } else {
          element.tooltip.style.display = "block";
          canvastip.style.display = "block";
        }
        break;
      default:
        return;
    }

    if (selector.paused) draw();
  };
})();

/**
 * Monitor resolution table.
 * <ol start="0">
 *  <li> 96     - standard CSS pixel density (1024X768) 13.3" (CRT)</li>
 *  <li> 96.42  - Sansung Syncmaster (1280X1024) 17" (HD)</li>
 *  <li> 117.5  - Dell U2515H, (2560x1440) 25" (QHD/2K)</li>
 *  <li> 127.68 - MacBook air 2017, (1440x900) 13.3"</li>
 *  <li> 141.21 - Inspiron 15 5848, (1920x1080) 15.6" (Full HD)</li>
 *  <li> 141.21 - LG Flatron E2350, (1920x1080) 23" (Full HD)</li>
 *  <li> 163.18 - Dell Plus (3840x2160) 27" (4K UHD)</li>
 *  <li> 326    - iPhone SE, (320x568) 4" DPR=2 (retina)</li>
 *  <li> 401    - iPhone 7+, (414x736) 5.5" DPR=3 (retina)</li>
 *  <li> 326    - iPhone 8, (375x667) 4.7" DPR=2 (retina)</li>
 *  <li> 326    - iPhone 11, (414x896) 6.1" DPR=2 (retina)</li>
 *  <li> 460    - iPhone 13, (390x844) 6.1" DPR=3 (retina)</li>
 *  <li> 326    - iPad mini 5, (768x1024) 7.9" DPR=2 (retina)</li>
 * </ol>
 * @type {Array<Array<Number>>}
 * @see {@link https://docs.photoprism.app/developer-guide/native-apps/device-resolutions/ Mobile Device Resolutions}
 * @see {@link https://www.ios-resolution.com/ iOS Resolution }
 */
const monitorTable = [
  [1024, 768, 13.3],
  [1280, 1024, 17],
  [2560, 1440, 25],
  [1440, 900, 13.3],
  [1920, 1080, 23], // this will be taken first
  [1920, 1080, 15.6],
  [3840, 2160, 27],
  [320, 568, 4],
  [414, 736, 5.5],
  [375, 667, 4.7],
  [414, 896, 6.1],
  [390, 844, 6.1],
  [768, 1024, 7.9],
];

/**
 * <p>Display GLSL and OpenGL versions,
 * device pixel ratio, ppi and {@link textimg} length (cm)
 * in the "options" element.</p>
 * The standard css pixel length is 1/96 of an inch.
 * @param {Number} index pixel density index.
 * @see {@link https://www.calculatorsoup.com/calculators/technology/ppi-calculator.php ppi calculator}
 * @see {@link https://pcmonitors.info/dell/dell-u2515h-with-25-inch-2560-x-1440-panel/ Dell U2515H pixel density}
 * @see {@link https://blisk.io/devices/details/macbook-air MacBook Air 2017 pixel density}
 * @see <a href="https://dl.dell.com/manuals/all-products/esuprt_laptop/esuprt_inspiron_laptop/inspiron-15-5548-laptop_reference guide_en-us.pdf">Inspiron 5848 pixel density</a>
 */
function displayVersions(index) {
  const opt = document.getElementById("options");
  // IOS returns a fixed value
  const dpr = getDevicePixelRatio();

  const { width, height } = getRealResolution(dpr);

  let ppi = 96;

  if (index) {
    const ppiValues = [96, 96.42, 117.5, 127.68, 141.21, 163.18, 326, 460];
    ppi = ppiValues[clamp(index, 0, ppiValues.length - 1)];
  } else {
    for (const m of monitorTable) {
      if (width == m[0] && height == m[1]) {
        ppi = calculatePPI(...m).toFixed(2);
        break;
      }
    }
  }

  let ppi_dpr;
  const scale = window.visualViewport.scale;
  if (isIOS) {
    ppi_dpr = (1 / ppi) * scale;
    ppi *= dpr;
  } else {
    ppi_dpr = dpr / ppi;
    if (!isSafari) ppi_dpr *= scale;
  }

  const length = textimg.width * ppi_dpr * 2.54;

  opt.innerHTML = `${gl.getParameter(
    gl.SHADING_LANGUAGE_VERSION,
  )}<br>${gl.getParameter(gl.VERSION)}
    <br>DPR: ${dpr.toFixed(2)}, SF: ${scale.toFixed(2)},
    ${length.toFixed(2)} cm, ${ppi} ppi
    <br>(${textimg.width} x ${textimg.height})px`;
}

/**
 * Returns the maximum device width and height in pixels.
 * @param {Number} dpr device pixel ratio.
 * @returns {Object<witdth:Number, height:Number>}
 */
function getRealResolution(dpr) {
  let width = screen.width;
  let height = screen.height;

  // console.log(`width: ${width}, height: ${height}, dpr=${dpr}`);

  if (!isSafari && !isIOS) {
    // we need the real width to address the monitorTable
    // firefox and chrome divides screen.width by dpr
    width = (width * dpr).toFixed(0);
    height = (height * dpr).toFixed(0);
  }

  // console.log(`width: ${width}, height: ${height}, dpr=${dpr}`);

  return { width, height };
}

/**
 * <p>Returns the monitor pixel density given its screen resolution and diagonal length.</p>
 * @param {Number} widthPixels horizontal resolution.
 * @param {Number} heightPixels vertical resolution.
 * @param {Number} diagonalInches diagonal length of the screen.
 * @returns {Number} pixels per inch.
 */
function calculatePPI(widthPixels, heightPixels, diagonalInches) {
  // Calculate the diagonal resolution in pixels using the Pythagorean theorem
  const diagonalPixels = Math.sqrt(
    Math.pow(widthPixels, 2) + Math.pow(heightPixels, 2),
  );

  // Calculate PPI by dividing diagonal pixels by diagonal inches
  const ppi = diagonalPixels / diagonalInches;

  return ppi;
}

/**
 * Returns the ratio of the resolution in physical pixels to
 * the resolution in CSS pixels for the current display device.
 * @returns {Number} device pixel ratio.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio Window: devicePixelRatio property}
 */
function getDevicePixelRatio() {
  let ratio = 1;
  const ua = navigator.userAgent.toLowerCase();
  // to account for zoom, change to use deviceXDPI instead of systemXDPI
  if (
    window.screen.systemXDPI !== undefined &&
    window.screen.logicalXDPI !== undefined &&
    window.screen.systemXDPI > window.screen.logicalXDPI
  ) {
    // older IE
    // only allow for values > 1
    ratio = window.screen.systemXDPI / window.screen.logicalXDPI;
  } else if (isIOS) {
    // IOS
    ratio = window.devicePixelRatio;
  } // ~-1 = 0 same as != -1
  else if (~ua.indexOf("safari")) {
    // safari
    ratio = window.outerWidth / window.innerWidth;
  } else if (window.devicePixelRatio !== undefined) {
    // firefox, chrome
    ratio = window.devicePixelRatio;
  }
  return ratio;
}

/**
 * Play a song from the given url link.
 * @param {String} url song url.
 */
function playSongFromLink(url = animSong) {
  audio.pause();
  audio.src = url;
  audio.loop = true;
  audio.load();

  audio.play().catch((error) => {
    console.error("Playback failed:", error);
    // Handle cases where the user has not interacted with the page yet
    console.log(
      "Please interact with the page (click a button) to enable audio playback.",
    );
  });
}

/**
 * <p>Scalar triple product of three vectors.</p>
 *
 * The absolute value of the scalar triple product represents
 * the volume of the parallelepiped formed by the three vectors
 * a, b, and c when originating from the same point.
 *
 * <p>The sign of the result indicates the orientation of the vectors
 * (whether they form a right-handed or left-handed system).
 * If the scalar triple product is zero,
 * it means the three vectors are coplanar (lie in the same plane).</p>
 * @param {vec3} a first vector.
 * @param {vec3} b second vector.
 * @param {vec3} c third vector.
 * @returns {Number} a⋅(b×c)
 * @see <a href="https://en.wikipedia.org/wiki/Scalar_triple_product">Scalar triple product</a>
 */
function scalarTripleProduct(a, b, c) {
  return vec3.dot(a, vec3.cross([], b, c));
}

/**
 * Clamp a value between a minimum and maximum value.
 * @param {Number} value value to be clamped.
 * @param {Number} min minimum value.
 * @param {Number} max maximum value.
 * @returns {Number} clamped value.
 */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * <p>Calculate the angle in radians between two vectors.</p>
 * <ul>
 *  	<li>θ = atan2(||v1 × v2||, v1 • v2))</li> or
 *    <li>θ = acos((v1 • v2) / (||v1|| ||v2||))</li>
 * </ul>
 * <pre>
 *    const dotProduct = clamp(vec3.dot(v1, v2), -1, 1)/(vec3.length(v1)*vec3.length(v2));
 *    const angleInRadians = Math.acos(dotProduct);
 * </pre>
 * @param {vec3} v1 first vector.
 * @param {vec3} v2 second vector.
 * @returns {Number} angle in radians between v1 and v2.
 * @see {@link https://www.quora.com/How-do-I-calculate-the-angle-between-two-vectors-in-3D-space-using-atan2 How do I calculate the angle between two vectors in 3D space using atan2?}
 */
function getAngleBetweenVectors(v1, v2) {
  // Calculate cross product
  const c = vec3.create();
  vec3.cross(c, v1, v2);

  // Calculate the dot product
  const dotProduct = vec3.dot(v1, v2);
  const angleInRadians = Math.atan2(vec3.length(c), dotProduct);

  return angleInRadians;
}

/**
 * <p>This function rotates the model around a given rotation axis (forward vector) after applying
 * a given {@link rotateModelTowardsCamera rotation matrix}
 * so its north vector (0,1,0) aligns with the screen y-axis (up vector).</p>
 * <p>The rotation prevents the globe from looking upside down by
 * keeping the standard orientation convention: Europe up and South America down.</p>
 * <p>Because the coordinate system is intrinsic, the up vector is calculated
 * by applying the inverse of the rotation matrix to the north vector.</p>
 * @param {mat4} out the receiving matrix.
 * @param {mat4} rotationMatrix transformation matrix applied to model.
 * @param {vec3} rotationAxis rotation axis.
 * @returns {mat4} out.
 * @see {@link https://stackoverflow.com/questions/15022630/how-to-calculate-the-angle-from-rotation-matrix How to calculate the angle from rotation matrix}
 * @see {@link https://roam-lab.github.io/files/ozaslan2025_euler.pdf Understanding 3D Rotations: EULER Angle Conventions}
 * @see {@link https://www.cs.utexas.edu/~theshark/courses/cs354/lectures/cs354-14.pdf Rotations and Orientation}
 * @see {@link https://collections.leventhalmap.org/search/commonwealth:9s161j433 The World turned Upside Down}
 */
function setYUp(out, rotationMatrix, rotationAxis) {
  // 'North' (y) vector in model space (intrinsic frame)
  const north = vec3.fromValues(0, 1, 0);
  // 'Up' vector in world space (extrinsic frame) after applying rotationMatrix
  const up = vec3.transformMat4([], north, mat4.invert([], rotationMatrix));
  const d = decomposeVector(north, rotationAxis).perp;

  // Angle onto the plane perpendicular to rotationAxis
  let angle = getAngleBetweenVectors(d, up);
  const tripleProd = scalarTripleProduct(rotationAxis, d, up);

  if (tripleProd < 0) {
    angle = -angle;
  }
  rotateGlobeAroundAxis(out, angle, rotationAxis);
  return out;
}

/**
 * Rotate the globe around a given axis by a given angle.
 * @param {mat4} out the receiving matrix.
 * @param {Number} angle angle in radians.
 * @param {vec3} axis rotation axis.
 * @returns {mat4} out.
 */
function rotateGlobeAroundAxis(out, angle, axis) {
  if (isZero(angle)) {
    // No significant rotation needed
    return mat4.identity(out);
  } else {
    mat4.fromRotation(out, angle, axis);
  }
  return out;
}

/**
 * <p>Rotate the model towards a given (forward) vector.</p>
 * <p>This function returns a rotation matrix to align the model's position
 * with the given forward vector. The globe will rotate around the axis
 * perpendicular to both the model's position and the forward vector,
 * and the angle between them determines the rotation amount.</p>
 *
 * As a consequence, the globe's north vector (0,1,0) in the intrinsic frame
 * can be rotated so that the 'earth' looks upside down.
 * However, the fix is simple and requires an additional rotation
 * around the modelForward vector by calling {@link setYUp} to keep
 * the standard orientation convention: Europe up and South America down.
 * @param {mat4} out the receiving matrix.
 * @param {vec3} modelPosition a model's vector in world coordinates.
 * @param {vec3} modelForward model's forward vector in world coordinates.
 * @returns {mat4} out.
 */
function rotateModelTowardsCamera(
  out,
  modelPosition,
  modelForward = vec3.fromValues(0, 0, 1),
) {
  // Calculate rotation axis (cross product)
  const rotationAxis = vec3.create();
  vec3.cross(rotationAxis, modelPosition, modelForward);
  if (isZero(vec3.sqrLen(rotationAxis))) {
    vec3.set(rotationAxis, 0, 0, 1); // default rotation axis (z-axis)
  }

  const angle = getAngleBetweenVectors(modelPosition, modelForward);
  if (isZero(angle)) {
    // No significant rotation needed
    return mat4.identity(out);
  }

  rotateGlobeAroundAxis(out, angle, rotationAxis);

  // Return the rotation matrix
  return out;
}

/**
 * <p>Draw the rhumb line ({@link loxodrome} is true),
 * or the meridian and parallel lines otherwise,
 * between two {@link GCS} locations on the texture image
 * for the Mercator projection.</p>
 * The loxodrome image is a straight line in the projection plane.
 * <p><b>Note</b>: for an equirectangular cylindrical projection, please use {@link equiLox}.
 * @param {CanvasRenderingContext2D} ctx 2D rendering context of the canvas.
 * @param {gpsCoordinates} loc1 previous location.
 * @param {gpsCoordinates} loc2 current location.
 * @returns {Number|null} bearing angle in degrees ∈ [000°, 360°)
 * or null, if {@link loxodrome} is false.
 * @see <figure>
 *      <a href="../images/straight.png"><img src="../images/straight.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Loxodrome (magenta) is a <br>straight line</figcaption>
 * </figure>
 */
function rhumbLine(ctx, loc1, loc2) {
  const uv1 = gcs2UV(loc1);
  const uv2 = gcs2UV(loc2);
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  uv1.t = 1 - uv1.t;
  uv2.t = 1 - uv2.t;
  if (mercator) {
    // mercator projection
    uv1.t = spherical2Mercator(uv1.s, uv1.t).y;
    uv2.t = spherical2Mercator(uv2.s, uv2.t).y;
  }

  // screen coordinates
  const px = uv1.s * w;
  const py = uv1.t * h;
  const x = uv2.s * w;
  const y = uv2.t * h;
  const dx = px - x;
  const dy = py - y;

  let bearingAngle = null;
  ctx.beginPath();
  if (loxodrome) {
    // relative to the positive y-axis
    bearingAngle = -toDegrees(Math.atan2(dx, dy));
    if (bearingAngle < 0) bearingAngle += 360;

    if (Math.abs(dx) < 2 && Math.abs(dy) < 2) {
      return bearingAngle; // same point
    }
    ctx.moveTo(px, py); // loxodrome
    ctx.lineTo(x, y);
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = colorTable.rhumb;
  } else {
    ctx.moveTo(x, 0); // meridian
    ctx.lineTo(x, h);
    ctx.moveTo(0, y); // parallel
    ctx.lineTo(w, y);
    ctx.lineWidth = 1;
    ctx.strokeStyle = colorTable.mer;
  }
  ctx.stroke();
  ctx.closePath();

  return bearingAngle;
}

/**
 * <p>Draw the rhumb line ({@link loxodrome} is true),
 * or the meridian and parallel lines otherwise,
 * between two {@link GCS} locations on the texture image
 * for the equirectangular cylindrical projection.</p>
 * The loxodrome image <u>will NOT be a straight line</u> in the plane of the
 * equidistant cylindrical projection, but another curve.
 * <p><b>Note</b>: for a Mercator projection, please use {@link rhumbLine}.
 * @param {CanvasRenderingContext2D} ctx 2D rendering context of the canvas.
 * @param {gpsCoordinates} loc1 previous location.
 * @param {gpsCoordinates} loc2 current location.
 * @param {Number} [n=20] number of points to approximate the loxodrome.
 * @returns {Number|null} bearing angle in degrees ∈ [000°, 360°)
 * or null, if {@link loxodrome} is false.
 * @see {@link https://www.mdpi.com/2220-9964/14/4/137 A New Derivation of the Formula for the Length of a Loxodrome Arc on a Sphere Using Cylindrical Projections}
 * @see <figure>
 *      <a href="../images/sigmoid.png"><img src="../images/sigmoid.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Loxodrome (magenta) is a sigmoid <br> (S-shaped curve) in the equirectangular projection</figcaption>
 * </figure>
 */
function equiLox(ctx, loc1, loc2, n = 20) {
  const lat1 = toRadian(loc1.latitude);
  const long1 = toRadian(loc1.longitude);
  let lat2 = toRadian(loc2.latitude);
  let long2 = toRadian(loc2.longitude);

  const w = ctx.canvas.width;
  const h = ctx.canvas.height;

  /**
   * Map a pair of (longitude, latitude) coordinates to screen coordinates
   * in the range [0,{@link element canvasimg.width}) x [0,{@link element canvasimg.height}).
   * @param {Number} long longitude in radians.
   * @param {Number} lat latitude in radians.
   * @returns {Array<Number, Number>} [x,y] in pixels.
   * @global
   */
  function toScreen(long, lat) {
    const x = ((long + Math.PI) / (2 * Math.PI)) * w;
    const y = h - ((lat + Math.PI / 2) / Math.PI) * h;
    return [x, y];
  }

  const q = toMercator;
  const dlong = long2 - long1;
  const ds = 1 / (n - 1);

  let bearingAngle = null;
  ctx.beginPath();
  if (loxodrome) {
    const q1 = q(lat1);
    const q2 = q(lat2);
    const dq = q2 - q1;

    // relative to the positive y-axis
    bearingAngle = toDegrees(Math.atan2(dlong, dq));
    if (bearingAngle < 0) bearingAngle += 360;

    ctx.strokeStyle = colorTable.rhumb;
    ctx.moveTo(...toScreen(long1, lat1)); // loxodrome

    ctx.lineWidth = lineWidth;
    if (isZero(dlong)) {
      ctx.lineTo(...toScreen(long2, lat2));
    } else if (isZero(dq)) {
      ctx.lineTo(...toScreen(long2, lat2));
    } else {
      const a = dlong / dq;
      const beta = -(long2 * q1 - long1 * q2) / dq;
      for (let i = 1; i < n; ++i) {
        const xi = long1 + i * ds * dlong;
        const yi = globeRadius * toSpherical((xi / globeRadius - beta) / a);
        ctx.lineTo(...toScreen(xi, yi));
      }
    }
  } else {
    ctx.moveTo(...toScreen(long2, -Math.PI / 2)); // meridian
    ctx.lineTo(...toScreen(long2, Math.PI / 2));
    ctx.moveTo(...toScreen(-Math.PI, lat2)); // parallel
    ctx.lineTo(...toScreen(Math.PI, lat2));
    ctx.strokeStyle = colorTable.mer;
    ctx.lineWidth = 1;
  }
  ctx.stroke();
  ctx.closePath();

  return bearingAngle;
}

/**
 * <p>Calculates loxodromic (rhumb line) distance between two points.</p>
 * <pre>
 * Formula:   Δψ = ln( tan(π/4 + φ2/2) / tan(π/4 + φ1/2) )
 *            q = Δφ / Δψ (or cosφ for E-W line)
 *            d = √(Δφ² + q²⋅Δλ²) ⋅ R 	(Pythagoras)
 *
 * where:     φ is geodetic latitude, ψ is isometric latitude, λ is longitude,
 *            Δλ is taking shortest route (<180°), R is the earth’s radius,
 *            ln is natural log
 * </pre>
 * @param {number} lat1 - latitude of first point in degrees.
 * @param {number} lon1 - longitude of first point in degrees.
 * @param {number} lat2 - latitude of second point in degrees.
 * @param {number} lon2 - longitude of second point in degrees.
 * @param {number} [R=earthRadius] - radius of the Earth in kilometers (default: 6371 km).
 * @returns {number} distance in kilometers.
 * @see {@link https://maritimesa.org/nautical-science-grade-11/2020/10/15/mercator-sailings/ Mercator sailings}
 * @see {@link https://siranah.de/html/sail020m.htm Notes on Loxodrome Calculations}
 * @see {@link https://www.atractor.pt/mat/loxodromica/saber_comprimento1-_en.html The loxodrome and two projections of the sphere}
 * @see {@link https://www.siranah.de/html/sail045e.htm Loxodrome Sailing}
 * @see {@link https://planetcalc.com/713/ Course angle and the distance between the two points on loxodrome}
 * @see {@link https://www.movable-type.co.uk/scripts/latlong.html Calculate distance, bearing and more between Latitude/Longitude points}
 * @see {@link https://www.techscience.com/RIG/v33n1/57061/html New Definitions of the Isometric Latitude and the Mercator Projection}
 */
function calculateLoxodromeDistance(lat1, lon1, lat2, lon2, R = earthRadius) {
  const dLat = toRadian(lat2 - lat1);
  const dLon = antimeridianCrossing(toRadian(lon2 - lon1));

  // tan(x) = sin(x)/cos(x), x ≠ π/2 + kπ, k ∈ ℤ
  // tan(90-x) = 1 / tan(x) = cos(x)/sin(x), x ≠ kπ, k ∈ ℤ
  // difference in projected latitude in Mercator chart
  const dmp = diffMercator(lat1, lat2);

  // q is the correction factor (longitude lines converge at the poles)
  // dLat / dmp, or cos(lat) for E-W line (lat1 === lat2)
  const q = !isZero(dmp) ? dLat / dmp : Math.cos(toRadian(lat1));

  return R * Math.sqrt(dLat * dLat + q * q * dLon * dLon);
}

/**
 * <p>Returns the bearing angle (azimuth) and
 * distance between two points on a loxodrome (rhumb line).</p>
 * <ul>
 *  <li>Δlat (Difference of Latitude): the north-south distance between
 *      the departure and destination points,
 *      measured in minutes of arc or nautical miles (1' = 1 NM).</li>
 *  <li>{@link bearingAngle Bearing} (θ): the constant angle (course)
 *      between the meridian and the path of the vessel.</li>
 *  <li>Departure (Δlat * tan(bearing)): the east-west distance in nautical miles,
 *      which changes depending on the latitude (narrowing towards the poles).</li>
 *  <li>Distance (D): the length of the loxodrome, calculated as:</li>
 *  <ul>
 *    <li>dLat = lat2 - lat1, in radians</li>
 *    <li>dLon = lon2 - lon1, in radians</li>
 *    <li>nautical miles = minutes of arc along a meridian (1' = 1 NM)</li>
 *    <li>sin(90-bearing) = cos(bearing)</li>
 *    <li>dLat = nm * sin(90-bearing) = nm * cos(bearing)</li>
 *    <li>D = R * |dLat| * sec (bearing), if dLat != 0 </li>
 *    <li>D = R * |dLon| * cos (lat1), if dLat == 0 </li>
 *  </ul>
 * </ul>
 * @param {GCS} gcs1 - latitude and longitude of the first point in degrees.
 * @param {GCS} gcs2 - latitude and longitude of the second point in degrees.
 * @param {number} [R=earthRadius] - radius of the Earth in kilometers (default: 6371 km).
 * @returns {Object<{bearing: Number, distance: Number}>} bearing angle from gcs1 to gcs2 and distance.
 * @see {@link https://maritimesa.org/nautical-science-grade-11/2020/10/15/mercator-sailings/ Mercator sailings}
 * @see {@link https://siranah.de/html/sail020m.htm Notes on Loxodrome Calculations}
 * @see {@link https://www.atractor.pt/mat/loxodromica/saber_comprimento1-_en.html The loxodrome and two projections of the sphere}
 * @see {@link https://www.siranah.de/html/sail045e.htm Loxodrome Sailing}
 * @see {@link https://planetcalc.com/713/ Course angle and the distance between the two points on loxodrome}
 * @see {@link https://www.movable-type.co.uk/scripts/latlong.html Calculate distance, bearing and more between Latitude/Longitude points}
 * @see {@link https://www.techscience.com/RIG/v33n1/57061/html New Definitions of the Isometric Latitude and the Mercator Projection}
 */
function bearingAngleAndDistance(gcs1, gcs2, R = earthRadius) {
  // Coordinates in decimal degrees (e.g. 2.89078, 12.79797)
  const { latitude: lat1, longitude: lon1 } = gcs1;
  const { latitude: lat2, longitude: lon2 } = gcs2;
  const dLat = toRadian(lat2 - lat1);
  const dLon = antimeridianCrossing(toRadian(lon2 - lon1));
  if (isZero(dLat)) {
    // along a parallel (lat1 === lat2)
    return {
      bearing: lon2 > lon1 ? 90 : 270,
      distance: R * Math.abs(dLon * Math.cos(toRadian(lat1))),
    };
  } else {
    const bearing = bearingAngle(gcs1, gcs2);
    return {
      bearing: bearing,
      distance: R * Math.abs(dLat / Math.cos(toRadian(bearing))),
    };
  }
}

/**
 * <p>Calculates loxodromic (rhumb line) distance between two points on cylinder.</p>
 * <p>Loxodromes appear as straight lines on a Mercator chart, but their length on the map
 * is generally larger than their actual shorter length on the spherical surface.
 * Calculations show that a loxodrome spanning latitudes (e.g., 55°S to 55°N)
 * can measure significantly more on the map compared to its actual length on the sphere.</p>
 *
 * <p>For example, the length of the loxodrome between Syracuse, New York and
 * Moscow with the assumed Earth’s radius is 8,283.2 km. The distance
 * between Syracuse and Moscow on a map drawn in the Mercator projection
 * is 12,820.7 km. This is the length of the loxodrome image on the map, which is
 * significantly different from the length of the loxodrome on the sphere.</p>
 * <pre>
 *    Syracuse, NY (lat1 = 43°00'00" N, lon1 = 76°00'00" W)  (43.046944, -76.144444)
 *    Moscow       (lat2 = 55°45'00" N, lon2 = 37°37'00" E)  (55.751244, 37.618423)
 *    R = 6370 km                                             R = 6371 km
 *    On chart = 12,820.7 km                                  On chart = 12,838 km
 *    On globe = 8,283.2 km                                   On globe = 8,290 km
 * </pre>
 * <ul>
 *  <li>Δlat (Difference of Latitude): the north-south distance between the departure and destination points,
 *      <br>measured in minutes of arc or nautical miles (1' = 1 NM).</li>
 *  <li>Δlon (Difference of Longitude): the east-west distance between the departure and destination points.
 *  <li>Distance (D): the length of the loxodrome, calculated as:</li>
 *  <ul>
 *    <li>dLat = lat2 - lat1, in radians</li>
 *    <li>dLon = lon2 - lon1, in radians</li>
 *    <li>D = √ (R * dLat) <sup>2</sup> + (R * dLon) <sup>2</sup></li>
 *    ---------------- Area ------------------
 *    <li>Sphere = 4πR² </li>
 *    <li>Equator = 2πR </li>
 *    <li>Chart Equirect = 2πR x πR = 2π²R²</li>
 *    <li>Chart Mercator = 2πR x 2πR = 4π²R²</li>
 *    <li>Cylinder = 2πRH = 2πR x πR = 2π²R² (2x1 aspect) </li>
 *    ----------- Area x Length -------------
 *    <li>Area(C) = Area(CE) > Area(S)</li>
 *    <lI>Loxodrome(C) = Loxodrome(CE) ≥ Loxodrome(S)</li>
 *  </ul>
 * </ul>
 * @param {number} lat1 - latitude of first point in degrees.
 * @param {number} lon1 - longitude of first point in degrees.
 * @param {number} lat2 - latitude of second point in degrees.
 * @param {number} lon2 - longitude of second point in degrees.
 * @param {number} [R=earthRadius] - radius of the Earth in kilometers (default: 6371 km).
 * @returns {number} distance in kilometers.
 * @see {@link https://www.gregschool.org/articles-page-6/2017/5/18/finding-the-geodesic-on-a-cylinder-mley2 Finding the Geodesic on a Cylinder}
 * @see <a href="../doc/A New Derivation of the Formula for the Length of a Loxodrome Arc on a Sphere Using Cylindrical Projections.pdf">A New Derivation of the Formula for the Length of a Loxodrome Arc on a Sphere Using Cylindrical Projections</a>
 * @see <figure>
 *    <img src="../images/Esfera_Arquimedes.png" width="256">
 *    <figcaption style="font-size: 200%">Archimedes: Area(S) = Area(C) = 2π r x 2r = 4π r²</figcaption>
 * </figure>
 * <figure>
 *    <img src="../images/Syracuse-Moscow.png" height="256">
 *    <img src="../images/Syracuse-Moscow-map.png" height="256">
 *    <img src="../images/Syracuse-Moscow-cyl.png" height="256">
 *    <figcaption style="font-size: 200%">Syracuse - Moscow (Azimuth: 80.19°)</figcaption>
 * </figure>
 */
function calculateLoxodromeDistanceCyl(
  lat1,
  lon1,
  lat2,
  lon2,
  R = earthRadius,
) {
  // on the chart - [0, 2π] x [-π/2, π/2]
  const dy = mercator ? diffMercator(lat1, lat2) : toRadian(lat2 - lat1);

  const dLon = antimeridianCrossing(toRadian(lon2 - lon1));

  return R * Math.sqrt(dy * dy + dLon * dLon);
}

/**
 * <p>Calculates the bearing angle (course) and distance between two points
 * on a cylinder using the loxodrome path.</p>
 * @param {GCS} gcs1 - latitude and longitude of the first point in degrees.
 * @param {GCS} gcs2 - latitude and longitude of the second point in degrees.
 * @param {Number} [R=earthRadius] - radius of the Earth in kilometers (default: 6371 km).
 * @returns {Object<{bearing: Number, distance: Number}>} bearing angle from gcs1 to gcs2 and distance.
 */
function bearingAngleAndDistanceCyl(gcs1, gcs2, R = earthRadius) {
  // on the cylinder - [0, 1] x [0, 1]
  const uv1 = gcs2UV(gcs1);
  const uv2 = gcs2UV(gcs2);
  const [, phi1, y1] = UV2Cylindrical(uv1); // [0, 2π] x [-height/2, height/2]
  const [, phi2, y2] = UV2Cylindrical(uv2);
  const dLon = antimeridianCrossing(phi2 - phi1);

  const { height } = getCylinderParameters();
  let sy = Math.PI / height; // [0, 2π] x [-π/2, π/2]
  if (mercator) sy *= 2; // [0, 2π] x [-π, π] (square)
  const dy = sy * (y2 - y1);

  return {
    bearing: coterminalAngle(toDegrees(Math.atan2(dLon, dy))),
    distance: R * Math.sqrt(dy * dy + dLon * dLon),
  };
}

/**
 * <p>Append a string at the end of the given location's remarkable list.</p>
 * A special escape string is used to find out if the information has already been added before.
 * If the information is null, and has been added before, it is removed.
 *
 * @param {Array<String>} remarkable given location remarkable list.
 * @param {String} info data to be appended, which must include the given escape string.
 * @param {String} [escape="\0"] escape string.
 */
function appendInfoToRemarkable(remarkable, info, escape = "\0") {
  const colon = remarkable.at(-1).indexOf(escape);
  if (info !== null) {
    if (colon > -1) {
      remarkable[remarkable.length - 1] = info;
    } else {
      remarkable.push(info);
    }
  } else {
    if (colon > -1) {
      remarkable.pop();
    }
  }
}

/**
 * If {@link loxodrome} is selected in the interface:</li>
 * <ul>
 *   <li>draw the loxodrome and {@link rhumbLine rhumb line},</li>
 *   <li>draw the great circle projection,</li>
 *   <li>{@link appendInfoToRemarkable add} the bearing angle
 *        to the current location's remarkable list.</li>
 * </ul>
 * Otherwise, just draw the meridian and parallel lines at the
 * {@link currentLocation} on the {@link element texture image},
 *
 * <p>The loxodrome is a straight line connecting the
 * {@link previousLocation previous} to the {@link currentLocation current} location
 * and its {@link https://www.youtube.com/watch?v=sALJGEUe9GA bearing angle}
 * is the angle it makes with the y-axis.</p>
 * @param {HTMLCanvasElement} [canvasimg=element.canvasimg] the canvas element to draw on.
 * @param {Boolean} clear whether to erase the {@link element image canvas} rectangle.
 * @return {Number|null} bearing angle in degrees ∈ [000°, 360°)
 * or null, if {@link loxodrome} is false.
 * @see <figure>
 *      <a href="../images/Sidney-Nuuk.png"><img src="../images/Sidney-Nuuk.png" height="256"></a>
 *      <a href="../images/Sidney-Nuuk-map.png"><img src="../images/Sidney-Nuuk-map.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Rhumb Line (red) - Great Circle (cyan)<br>Sidney - Nuuk (16301 km, 52.53°)</figcaption>
 *      </figure>
 */
function drawLinesOnImage(canvasimg = element.canvasimg, clear = true) {
  let bearingAngle = null;

  const ctx = canvasimg.getContext("2d");
  if (clear) {
    ctx.clearRect(0, 0, canvasimg.width, canvasimg.height);
  }

  if (selector.equator) {
    const location = getLatLon(gpsCoordinates[currentLocation]);
    const prev = getLatLon(previousLocation);
    const dlong = location.longitude - previousLocation.longitude;

    const projection = mercator ? rhumbLine : equiLox;
    // antimeridian crossing testing - break line in two segments
    if (dlong > 180 && loxodrome) {
      location.longitude -= 360;
      projection(ctx, previousLocation, location); // let clipping handle it
      prev.longitude += 360;
      bearingAngle = projection(ctx, prev, gpsCoordinates[currentLocation]);
    } else if (dlong < -180 && loxodrome) {
      location.longitude += 360;
      projection(ctx, previousLocation, location); // let clipping handle it
      prev.longitude -= 360;
      bearingAngle = projection(ctx, prev, gpsCoordinates[currentLocation]);
    } else {
      bearingAngle = projection(ctx, previousLocation, location);
    }

    const remarkable = gpsCoordinates[currentLocation].remarkable;

    // add the azimuth of the current location to its remarkable list
    const AZ = bearingAngle
      ? `Bearing Angle: ${fmtdeg.format(bearingAngle)}\0`
      : null;
    appendInfoToRemarkable(remarkable, AZ);

    const country = gpsCoordinates[currentLocation].country || "";
    canvastip.innerHTML = `${currentLocation}, ${country}<br>${remarkable.join(
      "<br>",
    )}`;

    if (mercatorVertices && loxodrome) {
      // draw great circle for mercator projection
      let first = true;
      let px;
      ctx.strokeStyle = colorTable.gc;
      ctx.beginPath();
      for (const m of mercatorVertices) {
        const mx = m.x * canvasimg.width;
        const my = (1 - m.y) * canvasimg.height;

        if (first) {
          ctx.moveTo(mx, my);
          first = false;
          px = mx;
        } else {
          if (Math.abs(px - mx) < canvasimg.width / 2) {
            ctx.lineTo(mx, my);
          } else {
            ctx.moveTo(mx, my);
          }
          px = mx;
        }
      }
      ctx.stroke();
      ctx.lineWidth = lineWidth;
      ctx.closePath();
    }
  }
  return bearingAngle;
}

/**
 * Draw the {@link gpsCoordinates} locations
 * on the texture image.
 * @param {HTMLCanvasElement} [canvasimg=element.canvasimg] the canvas element to draw on.
 */
function drawLocationsOnImage(canvasimg = element.canvasimg) {
  const ctx = canvasimg.getContext("2d");
  //  ctx.clearRect(0, 0, canvasimg.width, canvasimg.height);

  for (const location of cities.country) {
    const gps = gpsCoordinates[location];
    const uv = gcs2UV(getLatLon(gps));
    uv.t = 1 - uv.t;
    if (mercator) {
      // mercator projection
      uv.t = spherical2Mercator(uv.s, uv.t).y;
    }

    // screen coordinates
    const x = uv.s * canvasimg.width;
    const y = uv.t * canvasimg.height;

    ctx.beginPath();
    ctx.arc(x, y, pointRadius, 0, Math.PI * 2);

    let color;
    if (location === "Unknown") color = colorTable.un;
    else if (["Null Island", "Void Island"].includes(location))
      color = colorTable.nu;
    else
      color = gps.remarkable.at(-1).includes(" BC")
        ? colorTable.bc
        : colorTable.ad;

    ctx.fillStyle = color;
    ctx.fill();
    ctx.closePath();
  }
}

/**
 * <p>Closure for selecting a texture from the menu.</p>
 * Tetrahedra and octahedra may need to be reloaded for
 * getting appropriate texture coordinates:
 * <ul>
 *  <li>mercator x equirectangular.</li>
 * </ul>
 * @function
 * @param {Boolean} getCnt indicates the need of getting textureCnt
 * from &lt;select&gt; element in html.
 */
const selectTexture = (() => {
  let previousMercator = undefined;

  return (getCnt = true) => {
    if (getCnt) {
      textureCnt = +element.textures.selectedIndex;
    }
    image.src = `./textures/${imageFilename[textureCnt]}`;
    mercator = imageFilename[textureCnt].includes("Mercator");
    isMap = checkForMapTexture(imageFilename[textureCnt]);
    element.merc.checked = mercator;

    if (previousMercator != mercator) {
      previousMercator = mercator;
      if (!noTexture) {
        selectModel(); // reload subdivision/sphere model
      }
    }
  };
})();

/**
 * Returns a new keyboard event
 * that can be passed to {@link handleKeyPress}.
 * @param {String} key char code.
 * @returns {KeyboardEvent} a keyboard event.
 */
const createEvent = (key) => {
  const code = key.charCodeAt();
  return new KeyboardEvent("keydown", {
    key: key,
    which: code,
    charCode: code,
    keyCode: code,
  });
};

/**
 * Selects a model from a menu and creates an {@link createEvent event} for it.
 * @see {@link https://encyclopediaofmath.org/wiki/Torus_knot Torus Knot}.
 */
function selectModel() {
  const val = document.getElementById("models").value;
  const key = {
    0: "u", // capsule
    1: "C", // cone
    2: "v", // cube
    3: "c", // cylinder
    4: "r", // ring
    5: "s", // sphere
    6: "p", // teapot
    7: "t", // torus
    8: "T", // knot
    9: "d", // dodecahedron
    10: "i", // icosahedron
    11: "o", // octahedron
    12: "w", // tetrahedron
    13: "S", // subdivision sphere
  };
  handleKeyPress(createEvent(key[val]));
}

/**
 * <p>Transforms object space coordinates into screen coordinates.</p>
 * @param {Array<Number>} out the receiving vector.
 * @param {vec3} vec 3D vector of object coordinates.
 * @param {mat4} modelMatrix model matrix.
 * @param {mat4} viewMatrix view matrix.
 * @param {mat4} projectionMatrix projection matrix.
 * @param {Array<Number>}viewport the current viewport (as from a gl.getParameter call).
 * @returns {Array<Number>} out.
 * @see {@link https://registry.khronos.org/OpenGL-Refpages/gl2.1/xhtml/gluProject.xml gluProject}
 * @see {@link https://math.hws.edu/graphicsbook/c7/s1.html#webgl3d.1.3 Transforming Coordinates}
 */
function project(
  out,
  vec,
  modelMatrix,
  viewMatrix,
  projectionMatrix,
  viewport,
) {
  const transform = mat4.multiply(
    [],
    projectionMatrix,
    mat4.multiply([], viewMatrix, modelMatrix),
  );

  const p = vec4.fromValues(...vec, 1);

  // project
  vec4.transformMat4(p, p, transform);

  // perspective division (dividing by w)
  vec4.scale(p, p, 1 / p[3]);

  // NDC [-1,1] to screen
  out[0] = viewport[0] + Math.round((p[0] + 1) * 0.5 * viewport[2]);
  out[1] = viewport[1] + Math.round((p[1] + 1) * 0.5 * viewport[3]);
  out[2] = p[2];

  return out;
}

/**
 * <p>Transforms screen coordinates into object space coordinates.</p>
 * @param {Array<Number>} out the receiving vector.
 * @param {vec3} vec 3D vector of screen coordinates.
 * @param {mat4} modelMatrix model matrix.
 * @param {mat4} viewMatrix view matrix.
 * @param {mat4} projectionMatrix projection matrix.
 * @param {Array<Number>} viewport the current viewport (as from a gl.getParameter call).
 * @returns {Array<Number>} out.
 * @see {@link https://nickthecoder.wordpress.com/2013/01/17/unproject-vec3-in-gl-matrix-library/ unproject vec3 in gl-matrix library}
 * @see {@link https://dondi.lmu.build/share/cg/unproject-explained.pdf “Unproject” Explained}
 * @see {@link https://registry.khronos.org/OpenGL-Refpages/gl2.1/xhtml/gluUnProject.xml gluUnProject}
 * @see {@link https://math.hws.edu/graphicsbook/c7/s1.html#webgl3d.1.3 Transforming Coordinates}
 */
function unproject(
  out,
  vec,
  modelMatrix,
  viewMatrix,
  projectionMatrix,
  viewport,
) {
  // normalized [-1,1]
  const x = (2 * vec[0] - viewport[0]) / viewport[2] - 1;
  const y = (2 * vec[1] - viewport[1]) / viewport[3] - 1;
  const z = vec[2];

  const transform = mat4.multiply(
    [],
    projectionMatrix,
    mat4.multiply([], viewMatrix, modelMatrix),
  );
  const invTransform = mat4.invert([], transform);

  const p = vec4.fromValues(x, y, z, 1);

  // unproject
  vec4.transformMat4(p, p, invTransform);

  // perspective division (dividing by w)
  vec4.scale(p, p, 1 / p[3]);

  out[0] = p[0];
  out[1] = p[1];
  out[2] = p[2];

  return out;
}

/**
 * <p>Find point of intersection between a line and a sphere.</p>
 * The line is defined by its origin and an end point.
 * The sphere is defined by its center and radius.
 * @param {vec3} o ray origin.
 * @param {vec3} p ray end point.
 * @param {vec3} c center of the sphere.
 * @param {Number} r radius of the sphere.
 * @returns {vec3|null} intersection point or null, if there is no intersection.
 * @see {@link https://en.wikipedia.org/wiki/Line–sphere_intersection Line-sphere intersection}
 */
function lineSphereIntersection(o, p, c, r) {
  // line direction
  const u = vec3.normalize([], vec3.subtract([], p, o)); // ||p - o||

  const oc = vec3.subtract([], o, c); // o - c
  const a = vec3.dot(u, oc); // u ⋅ oc
  const b = vec3.dot(oc, oc); // ||oc||^2
  const delta = a * a - b + r * r;
  let dist;
  if (delta > 0) {
    const sqrt_delta = Math.sqrt(delta);
    const d1 = -a + sqrt_delta;
    const d2 = -a - sqrt_delta;
    dist = Math.min(d1, d2);
  } else if (isZero(delta, 1e-6)) {
    dist = -a;
  } else {
    // no intersection
    return null;
  }

  return vec3.scaleAndAdd([], o, u, dist); // o + u * dist
}

/**
 * <p>Find point of intersection between a line and a cylinder.</p>
 * The line is defined by its origin and an end point.
 * The cylinder is defined by its center, radius and height.
 * @param {vec3} o ray origin.
 * @param {vec3} p ray end point.
 * @param {vec3} ct center of the cylinder.
 * @param {Number} r radius of the cylinder.
 * @param {Number} height height of the cylinder.
 * @returns {vec3|null} intersection point or null, if there is no intersection.
 * @see {@link https://en.wikipedia.org/wiki/Line-cylinder_intersection Line-cylinder intersection}
 * @see {@link https://www.illusioncatalyst.com/notes_files/mathematics/line_cylinder_intersection.php Illusion Catalyst - Line Cylinder Intersection}
 */
function lineCylinderIntersection(o, p, ct, r, height) {
  // line direction
  const v = vec3.normalize([], vec3.subtract([], p, o)); // ||p - o||

  const H = vec3.fromValues(ct[0], ct[1] + height / 2, ct[2]); // cylinder top center
  const C = vec3.fromValues(ct[0], ct[1] - height / 2, ct[2]); // cylinder bottom center
  const HC = vec3.subtract([], H, C); // H - C
  const h = vec3.normalize([], HC); // (H - C) / ||H - C||
  const w = vec3.subtract([], o, C); // o - C;
  const r2 = r * r; // r²

  // ||v||² - (v ⋅ h)²
  const a = vec3.sqrLen(v) - Math.pow(vec3.dot(v, h), 2);
  // 2 * ((v ⋅ w) - (v ⋅ h)(w ⋅ h))
  const b = 2 * (vec3.dot(v, w) - vec3.dot(v, h) * vec3.dot(w, h));
  // ||w||² - (w ⋅ h)² - r²
  const c = vec3.sqrLen(w) - Math.pow(vec3.dot(w, h), 2) - r2;

  const delta = b * b - 4 * a * c;
  let dist;
  if (delta > 0) {
    const sqrt_delta = Math.sqrt(delta);
    const d1 = (-b + sqrt_delta) / (2 * a);
    const d2 = (-b - sqrt_delta) / (2 * a);
    dist = Math.min(d1, d2);
  } else if (isZero(delta, 1e-6)) {
    dist = -b / (2 * a);
  } else {
    // no intersection
    return null;
  }

  const int = vec3.scaleAndAdd([], o, v, dist); // o + v * dist
  const h_int = vec3.dot(vec3.subtract([], int, C), h); // (int - C) ⋅ h
  if (0 < h_int && h_int <= vec3.length(HC)) {
    // 0 < (int - C) ⋅ h < ||H - C||
    // intersection inside the cylinder height
    return int;
  } else if (h_int > vec3.length(HC)) {
    // The intersection is above the top of the cylinder.
    // Test the intersection with the top cap.
    const capTop = linePlaneIntersection(o, p, H, [0, 1, 0]);
    if (capTop && vec3.sqrDist(capTop, H) <= r2) {
      return capTop;
    }
  } else if (h_int < 0) {
    // The intersection is below the base of the cylinder.
    // Test the intersection with the base cap.
    const capBase = linePlaneIntersection(o, p, C, [0, -1, 0]);
    if (capBase && vec3.sqrDist(capBase, C) <= r2) {
      return capBase;
    }
  }
  return null;
}

/**
 * <p>Find point of intersection between a line and a cone.</p>
 * The line is defined by its origin and an end point.
 * The cone is defined by its center, radius and height.
 * @param {vec3} o ray origin.
 * @param {vec3} p ray end point.
 * @param {vec3} ct center of the cone.
 * @param {Number} r radius of the cone.
 * @param {Number} height height of the cone.
 * @returns {vec3|null} intersection point or null, if there is no intersection.
 * @see {@link https://en.wikipedia.org/wiki/Line-cone_intersection Line-cone intersection}
 * @see {@link https://www.illusioncatalyst.com/notes_files/mathematics/line_cone_intersection.php Illusion Catalyst - Line Cone Intersection}
 */
function lineConeIntersection(o, p, ct, r, height) {
  // line direction
  const v = vec3.normalize([], vec3.subtract([], p, o)); // ||p - o||

  const H = vec3.fromValues(ct[0], ct[1] + height / 2, ct[2]); // cone apex (tip)
  const C = vec3.fromValues(ct[0], ct[1] - height / 2, ct[2]); // cone bottom center
  const HC = vec3.subtract([], C, H); // C - H
  const h = vec3.normalize([], HC); // (C - H) / ||C - H||
  const w = vec3.subtract([], o, H); // o - H;
  const r2 = r * r; // r²
  const m = r2 / vec3.sqrLen(HC); // r² / ||C - H||²

  // ||v||² - m (v ⋅ h)² - (v . h)²
  const a = vec3.sqrLen(v) - Math.pow(vec3.dot(v, h), 2) * (m + 1);
  // 2 * ((v ⋅ w) - m (v ⋅ h)(w ⋅ h) - (v ⋅ h)(w ⋅ h))
  const b = 2 * (vec3.dot(v, w) - vec3.dot(v, h) * vec3.dot(w, h) * (m + 1));
  // ||w||² - m (w ⋅ h)² - (w ⋅ h)²
  const c = vec3.sqrLen(w) - Math.pow(vec3.dot(w, h), 2) * (m + 1);

  const delta = b * b - 4 * a * c;
  let dist;
  if (delta > 0) {
    const sqrt_delta = Math.sqrt(delta);
    const d1 = (-b + sqrt_delta) / (2 * a);
    const d2 = (-b - sqrt_delta) / (2 * a);
    dist = Math.min(d1, d2);
  } else if (isZero(delta, 1e-6)) {
    dist = -b / (2 * a);
  } else {
    // no intersection
    return null;
  }

  const int = vec3.scaleAndAdd([], o, v, dist); // o + v * dist
  const h_int = vec3.dot(vec3.subtract([], int, H), h); // (int - H) ⋅ h
  if (0 < h_int && h_int <= vec3.length(HC)) {
    // 0 < (int - H) ⋅ h < ||C − H||
    // intersection inside the cone height
    return int;
  } else if (h_int > vec3.length(HC)) {
    // The intersection is below the base of the cone.
    // Test the intersection with the base cap.
    const capBase = linePlaneIntersection(o, p, C, [0, -1, 0]);
    if (capBase && vec3.sqrDist(capBase, C) <= r2) {
      return capBase;
    }
  }
  return null;
}

/**
 * <p>Find point of intersection between a line and a plane.</p>
 * The line is defined by its origin and an end point.
 * The plane is defined by a point on it and its normal vector.
 * @param {vec3} o ray origin.
 * @param {vec3} p ray end point.
 * @param {vec3} pt point defining the plane position.
 * @param {vec3} normal plane normal.
 * @returns {vec3|null} intersection point or null, if there is no intersection.
 * @see {@link https://en.wikipedia.org/wiki/Line-plane_intersection Line-plane intersection}
 * @see {@link https://www.illusioncatalyst.com/notes_files/mathematics/line_plane_intersection.php Illusion Catalyst - Line Plane Intersection}
 */
function linePlaneIntersection(o, p, pt, normal) {
  const n = vec3.normalize([], normal);

  // line direction
  const v = vec3.normalize([], vec3.subtract([], p, o)); // ||p - o||

  const dotVN = vec3.dot(v, n); // v . n

  if (dotVN != 0) {
    const t = -vec3.dot(vec3.subtract([], o, pt), n) / dotVN; // - (o - pt).n / (v.n)
    return vec3.scaleAndAdd([], o, v, t); // o + v * t
  }
  return null;
}

/**
 * Select next texture and creates an {@link createEvent event} "n" for it.
 */
function nextTexture() {
  handleKeyPress(createEvent("n"));
}

/**
 * Select previous texture and creates an {@link createEvent event} "N" for it.
 */
function previousTexture() {
  handleKeyPress(createEvent("N"));
}

/**
 * Select next subdivision level and creates an {@link createEvent event} "m" for it.
 */
function nextLevel() {
  handleKeyPress(createEvent("m"));
}

/**
 * Select previous subdivision level and creates an {@link createEvent event} "M" for it.
 */
function previousLevel() {
  handleKeyPress(createEvent("M"));
}

/**
 * Increase zoom level and creates an {@link createEvent event} ↓ for it.
 */
function zoomIn() {
  handleKeyPress(createEvent("ArrowDown"));
}

/**
 * Decrease zoom level and creates an {@link createEvent event} ↑ for it.
 */
function zoomOut() {
  handleKeyPress(createEvent("ArrowUp"));
}

/**
 * Creates a ray through the pixel at (x, y)
 * on the canvas, unprojects it, and returns its intersection
 * against a {@link https://mathworld.wolfram.com/QuadraticSurface.html quadric surface}:
 * {@link lineConeIntersection cone}, {@link lineCylinderIntersection cylinder} or {@link lineSphereIntersection sphere}.
 * @param {Number} x pixel x coordinate.
 * @param {Number} y pixel y coordinate.
 * @returns {vec3|null} intersection point in world coordinates or null if no intersection.
 */
function pixelRayIntersection(x, y) {
  const viewport = gl.getParameter(gl.VIEWPORT);
  y = viewport[3] - y;

  // ray origin in world coordinates
  const o = unproject(
    [],
    vec3.fromValues(x, y, 0),
    getModelMatrix(),
    viewMatrix,
    projection,
    viewport,
  );

  // ray end point in world coordinates
  const p = unproject(
    [],
    vec3.fromValues(x, y, 1),
    getModelMatrix(),
    viewMatrix,
    projection,
    viewport,
  );

  if (isCylinder()) {
    const { r, height } = getCylinderParameters(mercator);
    return lineCylinderIntersection(o, p, [0, 0, 0], r, height);
  } else if (isCone()) {
    const { r, height: h } = getConeParameters();
    return lineConeIntersection(o, p, [0, 0, 0], r, h);
  } else return lineSphereIntersection(o, p, [0, 0, 0], globeRadius);
}

/**
 * <p>Checks if the device is a touch device.</p>
 * It checks for the presence of touch events in the window object
 * and the maximum number of touch points supported by the device.
 * This is useful for determining if the application should use touch-specific
 * features or fall back to mouse events.
 * @returns {Boolean} true if the device is a touch device, false otherwise.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Touch_events/ Touch events}
 */
const isTouchDevice = () => {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0
  );
};

/**
 * Format a number including a plus sign for positive numbers.
 * @param {Number} num number.
 * @param {Number} decimals number of digits to appear after the decimal point.
 * @return {String} a string representing the given number using fixed-point notation.
 */
function formatNumberWithSign(num, decimals) {
  let fixedString = num.toFixed(decimals);
  const eps = 1 / decimals;
  if (num > eps) {
    return `+${fixedString.padStart(decimals + 4, "0")}`;
  } else if (Math.abs(num) < eps) {
    fixedString = `0.${"0".repeat(decimals)}`;
  } else {
    fixedString = `–${fixedString.substring(1).padStart(decimals + 4, "0")}`;
  }
  return fixedString;
}

/**
 * <p>Updates the {@link currentMeridian current meridian} based on the given pixel position.</p>
 * It calculates the {@link pixelRayIntersection intersection} of the pixel ray with the sphere
 * and converts the intersection point to spherical coordinates.
 * If the intersection exists, it updates the {@link currentMeridian} variable
 * and displays the coordinates in the {@link canvastip} element.
 * <p>Note that there is no cursor position on {@link isTouchDevice touch devices}.</p>
 * @param {Number} x pixel x coordinate.
 * @param {Number} y pixel y coordinate.
 * @param {Boolean} setCurrentMeridian if true, updates the currentMeridian variable.
 * @see {@link pixelRayIntersection pixelRayIntersection()}
 */
function updateCurrentMeridian(x, y, setCurrentMeridian = true) {
  const intersection = pixelRayIntersection(x, y);
  if (intersection) {
    const uv = cartesian2Spherical(intersection, globeRadius);
    const gcs = spherical2gcs(uv);
    if (setCurrentMeridian) {
      currentMeridian.longitude = gcs.longitude;
      currentMeridian.latitude = gcs.latitude;
    }
    if (selector.tooltip) {
      canvastip.innerHTML = `(${formatNumberWithSign(gcs.longitude, 2)},
                ${formatNumberWithSign(gcs.latitude, 2)})`;
      canvastip.style.display = "block";
    }
  } else {
    // cursor outside the globe
    updateCurrentMeridian(...phongHighlight, setCurrentMeridian);
  }
}

/**
 * <p>Draws the texture image on a canvas as a background.</p>
 * This allows the texture to be used as a background for the WebGL rendering.
 * @param {HTMLCanvasElement} [canvas=element.canvasimg] the canvas element to draw on.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation CanvasRenderingContext2D.globalCompositeOperation}
 */
function chartBackground(canvas = element.canvasimg) {
  const ctx = canvas.getContext("2d");
  ctx.drawImage(element.textimg, 0, 0, canvas.width, canvas.height);
}

/**
 * <p>Converts the content of a canvas to a Blob object.</p>
 * This is useful for saving the canvas content as an image file.
 * @param {HTMLCanvasElement} canvas the canvas element to convert.
 * @returns {Promise<Blob>} a promise that resolves to a Blob object representing the canvas content.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob HTMLCanvasElement.toBlob()}
 */
const toBlob = (canvas, type = "image/png", quality = 0.9) => {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else reject(new Error("Failed to convert canvas to Blob."));
      },
      type,
      quality,
    );
  });
};

/**
 * <p>Saves the current WebGL canvas content as a PNG image.</p>
 * Ensure preserveDrawingBuffer is true if needed for capturing post-render content:
 * <ul>
 * <li>const gl = canvas.getContext('theCanvas', { preserveDrawingBuffer: true });</li>
 *
 * @param {Blob} blob image blob.
 * @param {String} filename name of the file to save.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static URL: createObjectURL() static method}
 */
function saveWebGLCanvasAsPNG(blob, filename) {
  const dataURL = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = dataURL;
  link.download = filename;

  document.body.appendChild(link); // Append to body to make it clickable
  link.click();
  document.body.removeChild(link); // Clean up the temporary link
  URL.revokeObjectURL(dataURL); // Release the object URL
}

/**
 * <p>Return cities ordered by date and the timeline.</p>
 * <ul>
 * <li>location</li>
 * <ul>
 * <li>Array(463) [ "Null Island", "Memphis", "Giza", "Luxor", "Thebes", "Aswan", "Troy", "Ionia (İzmir)", "Babylon", "Miletus", … ]</li>
 * </ul>
 * <li>timeline</li>
 * <ul>
 * <li>Array(463) [ -9007199254740991, -2670, -2613, -2051, -1400, -1279, -1183, -850, -605, -585, … ]</li>
 * </ul>
 * <li>timemap</li>
 * <ul>
 * <li>Object { "Null Island": -9007199254740991, "Memphis": -2670, "Giza": -2613, "Luxor": -2051, "Thebes": -1400, "Aswan": -1279,
 *              "Troy": -1183, "Ionia (İzmir)": -850, "Babylon": -605, "Miletus": -585, … }</li>
 * </ul>
 * </ul>
 * @param {Array<gpsCoordinates>} [data=cities.byLongitude] array of gpsCoordinates objects.
 * @return {Array<Array>} sort-value - array of location names, timeline and timemap.
 * @property {Array<String>} 0 sort-value.location - list of names ordered by date.
 * @property {Array<Number>} 1 sort-value.timeline - list of corresponding years.
 * @property {Object<{String,Number}>} 2 sort-value.map - map associating city names to dates.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort Array.prototype.sort()}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries Object.fromEntries()}
 * @see {@link https://www.math.uwaterloo.ca/tsp/index.html Traveling Salesman Problem}
 * @see {@link https://en.wikipedia.org/wiki/Timelines_of_Big_History Timelines of Big History}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCFullYear Date.prototype.getUTCFullYear()}
 */
function sortCitiesByDate(data = cities.byLongitude) {
  /**
   * <p>Return a {@link gpsCoordinates location} historical figure's last date mentioned and timeline.<p>
   * In case it is a range of dates (first-second), it returns the first date.
   *
   * <p>I would like to return Date.parse(date).
   * However, it does not work with BC dates (negative years).</p>
   *
   * @param {String} v location name.
   * @return {Array<Number>} year (negative for BC dates), month and day of the date.
   * @global
   * @function
   * @throws {RangeError} invalid or missing location date.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse Date.parse()}
   */
  const getDate = (v) => {
    if (v == "Unknown") return [Number.MAX_VALUE, 0, 1]; // must be the last
    if (v == "Null Island") return [Number.MIN_SAFE_INTEGER, 0, 1]; // must be the first
    // "American Civil War, 12 April 1861-26 May 1865"
    let remDate = gpsCoordinates[v].remarkable.at(-1).split(",");
    // skip bearing angle in last line when loxodrome is "on"
    if (remDate[0].includes("Bearing")) {
      remDate = gpsCoordinates[v].remarkable.at(-2).split(",");
    }
    // ["American Civil War", "12 April 1861-26 May 1865"]
    if (remDate.length > 1) {
      let date = remDate.at(-1).split("-");
      // ["12 April 1861", "26 May 1865"]

      date = date[0].trim(); // "12 April 1861"
      // "4 March 1933 BC"
      let bc = false;
      if (remDate.some((s) => s.includes(" BC"))) {
        // if the date is BC, it must be negative
        date = date.replace("BC", "").trim().padStart(4, "0");
        bc = true;
      }

      // date before year 100 is set as 19xx - I gave up...
      const y = date.substring(date.lastIndexOf(" ")).trim();
      // new Date ("February 1971") → Invalid Date
      if (date.split(" ").length === 2) {
        date = `1 ${date}`; // set day to 1
      }
      const d = new Date(date);
      const year =
        d instanceof Date && !isNaN(d)
          ? y.length < 4
            ? +y
            : d.getUTCFullYear()
          : +y;

      // NaN (if date is invalid) is always a falsy value in JavaScript
      return [bc ? -year : year, d.getUTCMonth() || 0, d.getUTCDate() || 1];
    } else {
      throw new RangeError("Invalid date!");
    }
  };

  // temporary array holds objects with position and sort-value
  const mapped = data.map((v, i) => {
    try {
      const d = getDate(v);
      return { i, year: d[0], month: d[1], day: d[2] };
    } catch (e) {
      console.error(`Error parsing date for location "${v}": ${e.message}`);
      return { i, year: 3000, month: 0, day: 1 }; // place at the end
    }
  });

  // sorting the mapped array containing the reduced values
  mapped.sort((a, b) => {
    if (a.year > b.year) {
      return 1;
    }
    if (a.year < b.year) {
      return -1;
    }
    const m = a.month - b.month;
    if (m != 0) return m;
    return a.day - b.day;
  });

  // mapped is now sorted by year, month and day
  const timeline = mapped.map((v) => v.year);
  // and the location names are in the same order
  // as the sorted mapped array
  // so we can map the original data to the sorted order
  // and return the sorted location names
  const location = mapped.map((v) => data[v.i]);

  const timemap = Object.fromEntries(
    location.map((key, index) => [key, timeline[index]]),
  );

  return [location, timeline, timemap];
}

/**
 * Return cities ordered by longitude and longitude list.
 * @param {Array<String>} [data=cities.byLongitude] array of gpsCoordinates objects.
 * @return {Array<Array>} sort-value - array of location names, longitudes and longmap.
 * @property {Array<String>} 0 sort-value.location - list of names ordered by longitude.
 * @property {Array<Number>} 1 sort-value.longitude - list of corresponding longitudes.
 * @property {Object<{String,Number}>} 2 sort-value.map - map associating city names to longitudes.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort Array.prototype.sort()}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries Object.fromEntries()}
 * @see {@link https://www.math.uwaterloo.ca/tsp/index.html Traveling Salesman Problem}
 */
function sortCitiesByLongitude(data = cities.byLongitude) {
  /**
   * <p>Return a {@link gpsCoordinates location} historical figure's longitude.<p>
   *
   * @param {String} v location name.
   * @return {Array<Number>} longitude and latitude.
   * @global
   * @function
   */
  const getLongitude = (v) => {
    if (v == "Unknown") return [Number.MAX_VALUE, 0]; // must be the last
    return [gpsCoordinates[v].longitude, gpsCoordinates[v].latitude];
  };

  // temporary array holds objects with position and sort-value
  const mapped = data.map((v, i) => {
    const d = getLongitude(v);
    return { i, lon: d[0], lat: d[1] };
  });

  // sorting the mapped array containing the reduced values
  mapped.sort((a, b) => {
    if (a.lon > b.lon) {
      return 1;
    }
    if (a.lon < b.lon) {
      return -1;
    }
    return a.lat - b.lat;
  });

  // mapped is now sorted by longitude
  const longitudes = mapped.map((v) => v.lon);
  // and the location names are in the same order
  // as the sorted mapped array
  // so we can map the original data to the sorted order
  // and return the sorted location names
  const location = mapped.map((v) => data[v.i]);

  const longmap = Object.fromEntries(
    location.map((key, index) => [key, longitudes[index]]),
  );

  return [location, longitudes, longmap];
}

/**
 * Set {@link gpsCoordinates GCS} coordinates for the "Unknown" location,
 * given its 'uv' coordinates.
 * @param {Object<{s: Number,t:Number}>} uv uv coordinates ∈ [0,1].
 * @returns {gpsCoordinates} new gps coordinates of "Unknown" location.
 */
function gcsForUnknownLocation(uv) {
  const unknown = gpsCoordinates["Unknown"];
  ({ latitude: unknown.latitude, longitude: unknown.longitude } =
    spherical2gcs(uv));
  displayLocations(); // unknown location has changed (blue dot)
  return unknown;
}

/**
 * <p>Appends event listeners to HTML {@link element elements}.</p>
 * <p>Also appends event listeners to the rot and mode input radio buttons.</p>
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener EventTarget: addEventListener()}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
 */
function addListeners() {
  /**
   * <p>Returns the major IOS version (e.g., 16).</p>
   * Note: returns 18 for IOS 26.
   * @returns {Number|null} ios version.
   * @global
   */
  function getIOSVersion() {
    const ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua)) {
      const match = ua.match(/OS (\d+)_(\d+)/);
      if (match) {
        return parseInt(match[1], 10);
      }
    }
    return null;
  }

  /**
   * @summary Executed when the mesh checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeMeshcheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.mesh.addEventListener("change", (event) =>
    handleKeyPress(createEvent("l")),
  );

  /**
   * @summary Executed when the axes checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeAxescheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.axes.addEventListener("change", (event) =>
    handleKeyPress(createEvent("a")),
  );

  /**
   * @summary Executed when the tooltip checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeTooltipcheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.tip.addEventListener("change", (event) =>
    handleKeyPress(createEvent("h")),
  );

  /**
   * @summary Executed when the closest element is clicked.
   * <p>Appends an event listener for events whose type attribute value is click.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event clickClosest
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event Element: click event}
   */
  element.closest.addEventListener("click", (event) =>
    handleKeyPress(createEvent("J")),
  );

  /**
   * @summary Executed when the next element is clicked.
   * <p>Appends an event listener for events whose type attribute value is click.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event clickNext
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event Element: click event}
   */
  element.next.addEventListener("click", (event) =>
    handleKeyPress(createEvent("g")),
  );

  /**
   * @summary Executed when the previous element is clicked.
   * <p>Appends an event listener for events whose type attribute value is click.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event clickPrevious
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event Element: click event}
   */
  element.previous.addEventListener("click", (event) =>
    handleKeyPress(createEvent("G")),
  );

  /**
   * @summary Executed when the animation element is clicked.
   * <p>Appends an event listener for events whose type attribute value is click.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event clickAnimation
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event Element: click event}
   */
  element.animation.addEventListener("click", (event) => {
    if (!selector.paused) {
      handleKeyPress(createEvent(" "));
    }
    playSongFromLink();
    handleKeyPress(createEvent("A"));
  });

  /**
   * @summary Executed when the screenshot element is changed.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeScreenshot
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  // element.print.addEventListener("click", (event) => {
  // handleKeyPress(createEvent("D"));
  // handleKeyPress(createEvent("P"));
  element.screenshot.addEventListener("change", (event) => {
    if (element.screenshot.value == "Globe") {
      handleKeyPress(createEvent("D"));
    } else {
      handleKeyPress(createEvent("P"));
    }
    element.screenshot.value = "Screenshot";
  });

  /**
   * <p>Fired when a &lt;input type="range"&gt; is in the
   * {@link https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range) Range state}
   * (by clicking or using the keyboard).</p>
   *
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * Executed when the slider is changed.
   *
   * @summary Appends an event listener for events whose type attribute value is change.
   *
   * @param {Event} event a generic event.
   * @event timeline
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */

  element.timeline.addEventListener("change", (event) =>
    handleKeyPress(createEvent("X")),
  );

  /**
   * @summary Executed when the equator checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeEquatorcheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.equator.addEventListener("change", (event) =>
    handleKeyPress(createEvent("E")),
  );

  /**
   * @summary Executed when the hws checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeHwscheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.hws.addEventListener("change", (event) =>
    handleKeyPress(createEvent("Alt")),
  );

  if (document.querySelector('input[name="rot"]')) {
    document.querySelectorAll('input[name="rot"]').forEach((elem) => {
      /**
       * @summary Executed when the rot input radio is checked (but not when unchecked).
       * <p>Appends an event listener for events whose type attribute value is change.<br>
       * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
       * the event is dispatched.</p>
       *
       * @event changeRotInputRadio
       * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
       */
      elem.addEventListener("change", function (event) {
        const item = event.target.value;
        handleKeyPress(createEvent(item));
      });
    });
  }

  if (document.querySelector('input[name="unit"]')) {
    document.querySelectorAll('input[name="unit"]').forEach((elem) => {
      /**
       * @summary Executed when the unit input radio is checked (but not when unchecked).
       * <p>Appends an event listener for events whose type attribute value is change.<br>
       * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
       * the event is dispatched.</p>
       *
       * @event changeUnitInputRadio
       * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
       */
      elem.addEventListener("change", function (event) {
        const item = event.target.value;
        handleKeyPress(createEvent(item));
      });
    });
  }

  if (document.querySelector('input[name="mode"]')) {
    document.querySelectorAll('input[name="mode"]').forEach((elem) => {
      /**
       * @summary Executed when the mode input radio is checked (but not when unchecked).
       * <p>Appends an event listener for events whose type attribute value is change.<br>
       * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
       * the event is dispatched.</p>
       *
       * @event changeModeInputRadio
       * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
       */
      elem.addEventListener("change", function (event) {
        const item = event.target.value;
        handleKeyPress(createEvent(item));
      });
    });
  }

  /**
   * @summary Executed when the fix_uv checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeFixUVcheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.fix_uv.addEventListener("change", (event) =>
    handleKeyPress(createEvent("f")),
  );

  /**
   * @summary Executed when the mercator checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeMercatorcheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.merc.addEventListener("change", (event) =>
    handleKeyPress(createEvent("K")),
  );

  /**
   * @summary Executed when the loxodrome checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeLoxodromecheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.loxodrome.addEventListener("change", (event) =>
    handleKeyPress(createEvent("F")),
  );

  /**
   * @summary Executed when the cull checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeCullcheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.cull.addEventListener("change", (event) =>
    handleKeyPress(createEvent("b")),
  );

  /**
   * @summary Executed when the cities checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeCitiescheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.byDate.addEventListener("change", (event) =>
    handleKeyPress(createEvent("W")),
  );

  /**
   * @summary Executed when the locations checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeLocationscheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.locations.addEventListener("change", (event) =>
    handleKeyPress(createEvent("L")),
  );

  /**
   * @summary Executed when the texture checkbox is checked or unchecked.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeTexturecheckBox
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.texture.addEventListener("change", (event) =>
    handleKeyPress(createEvent("k")),
  );

  /**
   * @summary Executed when the textures &lt;select&gt; is changed.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link selectTexture callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeTextureSelect
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.textures.addEventListener("change", (event) => {
    selectTexture();
    document.activeElement.blur();
  });

  /**
   * Executed when the models &lt;select&gt; is changed.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link selectModel callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeModelsSelect
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.models.addEventListener("change", (event) => selectModel());

  /**
   * Executed when the country &lt;select&gt; is changed.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link displayLocations callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeCountrySelect
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.country.addEventListener("change", (event) => {
    country = element.country.value;
    displayLocations();
    setCountryDescription(country);
  });

  /**
   * <p>Prevent country selection events whose type attribute value is keydown.</p>
   * <p>Appends an event listener for events whose type attribute value is keydown.<br>
   * The {@link https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault callback}
   * argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event keydownCountrySelect
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event Element: keydown event}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault Event.preventDefault() method}
   */
  element.country.addEventListener("keydown", (event) => {
    // prevent selection by key press for not interfering with other shortcuts
    event.preventDefault();
  });

  /**
   * <p>Gets the latitude and longitude on the texture image when clicked upon
   * and draws its position on the map.</p>
   * The pointerdown event is fired when a pointer becomes active.
   * For mouse, it is fired when the device transitions from no buttons pressed to at least one button pressed.
   * For touch, it is fired when physical contact is made with the digitizer.
   * For pen, it is fired when the stylus makes physical contact with the digitizer.
   * @event pointerdown-textimg
   * @param {PointerEvent} event a pointer event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/offsetX MouseEvent: offsetX property}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerdown_event Element: pointerdown event}
   * @see {@link https://caniuse.com/pointer Pointer events}
   */
  element.textimg.addEventListener("pointerdown", (event) => {
    const x = event.offsetX;
    let y = event.offsetY;
    y = event.target.height - y;

    const uv = {
      s: x / event.target.width,
      t: y / event.target.height,
    };

    if (mercator) {
      // mercator projection
      uv.t = mercator2Spherical(uv.s, uv.t).t;
    }

    previousLocation = structuredClone(gpsCoordinates[currentLocation]);
    previousLocation.country = "previous";
    cities.previous = currentLocation;

    gcsForUnknownLocation(uv);
    currentLocation = cities.current.at(-2);
    const ct = country;
    country = "";
    handleKeyPress(createEvent("g"));
    country = ct;
    setCountryDescription(country);
  });

  /**
   * <p>Displays the u and v normalized coordinates on the texture image
   * when pointer is moved upon, or longitude and latitude if the Alt key
   * is also held down while moving.</p>
   * <p>If the Control key is held down, displays the
   * {@link closestSite closest site} instead.<p>
   * <p>The pointermove event is fired when a pointer changes coordinates,
   * and the pointer has not been canceled by a browser touch-action.
   * It's very similar to the mousemove event, but with more features.</p>
   *
   * These events happen whether or not any pointer buttons are pressed.
   * They can fire at a very high rate, depends on how fast the user moves the pointer,
   * how fast the machine is, what other tasks and processes are happening, etc.
   * @event pointermove-textimg
   * @param {PointerEvent} event a pointer event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/offsetX MouseEvent: offsetX property}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/pointermove_event Element: pointermove event}
   * @see {@link https://caniuse.com/pointer Pointer events}
   */
  element.textimg.addEventListener("pointermove", (event) => {
    // tooltip on mouse hoover
    if (!selector.tooltip) {
      element.tooltip.innerHTML = "";
      element.tooltip.style.display = "none";
      return;
    }

    const x = event.offsetX;
    let y = event.offsetY;
    y = event.target.height - y;

    const uv = {
      s: x / event.target.width,
      t: y / event.target.height,
    };

    if (mercator) {
      // mercator projection
      uv.t = mercator2Spherical(uv.s, uv.t).t;
    }

    element.tooltip.style.top = `${event.offsetY + 15}px`;
    element.tooltip.style.left = `${x}px`;
    if (controlPressed) {
      const gcs = spherical2gcs(uv);
      const cs = closestSite(gcs);
      // closest site name and distance in km
      element.tooltip.innerHTML = `(${cs.site}, ${(cs.distance / 1000).toFixed(
        0,
      )}km)`;
    } else if (altPressed) {
      // gcs coordinates
      const { latitude, longitude } = spherical2gcs(uv);
      element.tooltip.innerHTML = `(${longitude.toFixed(3)}, ${latitude.toFixed(
        3,
      )})`;
    } else {
      // UV normalized
      element.tooltip.innerHTML = `(${uv.s.toFixed(3)}, ${uv.t.toFixed(3)})`;
    }
    element.tooltip.style.display = "block";
  });

  /**
   * <p>Remove the tooltip when pointer is outside the textimg element.</p>
   *
   * The pointerout event is fired for several reasons including:
   * <ul>
   * <li>pointing device is moved out of the hit test boundaries of an element;</li>
   * <li>firing the pointerup event for a device that does not support hover (see pointerup);</li>
   * <li>after firing the pointercancel event (see pointercancel);</li>
   * <li>when a pen stylus leaves the hover range detectable by the digitizer.</li>
   * </ul>
   * @event pointerout-textimg
   * @param {PointerEvent} event a pointer event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerout_event Element: pointerout event}
   */
  element.textimg.addEventListener("pointerout", (event) => {
    element.tooltip.innerHTML = "";
    element.tooltip.style.display = "none";
  });

  /**
   * <p>Variables moving and {@link clicked} are used to distinguish between a simple click
   * and a click followed by drag while using the {@link rotator}.</p>
   * <p>When the pointer is down, moving is set to false and clicked is set to true.
   * When the pointer moves, moving is set to true if clicked is also true.
   * When the pointer is up, if moving is true, both moving and clicked are set to false.</p>
   * @type {Boolean}
   */
  let moving = false;

  /**
   * We need to know if the pointer is being held down while {@link moving} the globe or not.
   * Otherwise, we would not be able to distinguish between a click and a drag,
   * while using the {@link rotator simpleRotator}.
   * @type {Boolean}
   */
  let clicked = false;

  /**
   * <p>Sets {@link moving} to false and {@link clicked} to true.</p>
   * The pointerdown event is fired when a pointer becomes active.
   * For mouse, it is fired when the device transitions from no buttons pressed to at least one button pressed.
   * For touch, it is fired when physical contact is made with the digitizer.
   * For pen, it is fired when the stylus makes physical contact with the digitizer.
   * <p>This behavior is different from mousedown events.
   * When using a physical mouse, mousedown events fire whenever any button on a mouse is pressed down.
   * pointerdown events fire only upon the first button press;
   * subsequent button presses don't fire pointerdown events.</p>
   * <p>Note: it is necessary to apply a delay of 50ms for IOS version beyond 17,
   * so the pointerup event is also fired.</p>
   * @event pointerdown-theCanvas
   * @param {PointerEvent} event a pointer event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerdown_event Element: pointerdown event}
   * @see {@link https://caniuse.com/pointer Pointer events}
   */
  canvas.addEventListener("pointerdown", (event) => {
    const oldIos = isIOS ? getIOSVersion() <= 16 : false;
    if (oldIos) {
      setTimeout(() => {
        clicked = true;
        moving = false;
      }, 50);
    } else {
      clicked = true;
      moving = false;
    }
  });

  /**
   * <p>Displays the {@link GCS} coordinates (longitude and latitude )
   * on the globe when pointer is moved upon or the closest site and distance if
   * ctrl key is pressed while moving the pointer.</p>
   * <p>Sets {@link moving} to true if {@link clicked} is also true.</p>
   * <p>The pointermove event is fired when a pointer changes coordinates,
   * and the pointer has not been canceled by a browser touch-action.
   * It's very similar to the mousemove event, but with more features.</p>
   *
   * These events happen whether or not any pointer buttons are pressed.
   * They can fire at a very high rate, depends on how fast the user moves the pointer,
   * how fast the machine is, what other tasks and processes are happening, etc.
   * @event pointermove-theCanvas
   * @param {PointerEvent} event a pointer event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/pointermove_event Element: pointermove event}
   * @see {@link https://caniuse.com/pointer Pointer events}
   */
  canvas.addEventListener("pointermove", (event) => {
    if (clicked) {
      moving = true;
      clicked = false; // we are moving the globe
      canvas.style.cursor = "pointer";
      if (axis === "q") axis = " ";
      return;
    }

    if (canvas.style.cursor !== "pointer") canvas.style.cursor = "crosshair";

    // tooltip on mouse hoover
    if (moving || !selector.tooltip) {
      canvastip.innerHTML = "";
      canvastip.style.display = "none";
    } else {
      const x = event.offsetX;
      const y = event.offsetY;
      cursorPosition = { x, y };
      const intersection = pixelRayIntersection(x, y);
      if (!intersection) {
        canvastip.innerHTML = "";
        canvastip.style.display = "none";
        return;
      }

      let uv;
      if (isCylinder()) {
        const { r, height } = getCylinderParameters(mercator);
        uv = cartesian2Cylindrical(intersection, height);
        if (mercator) {
          // mercator projection
          uv.t = mercator2Spherical(uv.s, uv.t).t;
        }
      } else if (isCone()) {
        const { height } = getConeParameters();
        uv = cartesian2Conical(intersection, height);
        if (mercator) {
          // mercator projection
          uv.t = mercator2Spherical(uv.s, uv.t).t;
        }
      } else {
        uv = cartesian2Spherical(intersection, globeRadius);
      }

      const gcs = spherical2gcs(uv);

      canvastip.style.top = `${y + 15}px`;
      canvastip.style.left = `${x}px`;
      if (controlPressed) {
        const cs = closestSite(gcs);
        // closest site name and distance in km
        if (cs.distance > 50e3) {
          canvastip.innerHTML = `(${cs.site}, ${(cs.distance / 1000).toFixed(
            0,
          )}km)`;
        } else {
          const gpsc = gpsCoordinates[cs.site];
          canvastip.innerHTML = `${cs.site}, ${
            gpsc.country
          }<br>${gpsc.remarkable.join("<br>")}`;
        }
      } else {
        // GCS coordinates
        canvastip.innerHTML = `(${gcs.longitude.toFixed(3)},
                          ${gcs.latitude.toFixed(3)})`;
      }
      canvastip.style.display = "block";
    }
  });

  /**
   * <p>Sets {@link clicked} to false and if {@link moving} is true, sets it to false and return,
   * because we are moving the globe.</br>
   * Otherwise, gets the latitude and longitude on the globe
   * and draws its position on the map.</p>
   * The pointerup event is fired when a pointer is no longer active.
   * This behavior is different from mouseup events.
   * When using a physical mouse, mouseup events fire whenever any button on a mouse is released.
   * pointerup events fire only upon the last button release; previous button releases,
   * while other buttons are held down, don't fire pointerup events.
   * @event pointerup-theCanvas
   * @param {PointerEvent} event a pointer event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerup_event Element: pointerup event}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/offsetX MouseEvent: offsetX property}
   * @see {@link https://caniuse.com/pointer Pointer events}
   */
  canvas.addEventListener("pointerup", (event) => {
    //if (event.buttons != 2) return;
    canvas.style.cursor = "crosshair";
    clicked = false;

    if (moving) {
      moving = false;
      return; // ignore if moving
    }

    // get the intersection point on the sphere
    const intersection = pixelRayIntersection(event.offsetX, event.offsetY);
    // increment or decrement based on the side of the canvas
    // where the pointer was clicked.
    let ch = event.offsetX > canvas.width / 2 ? "g" : "G";
    const ct = country;
    if (intersection) {
      let uv;
      if (isCylinder()) {
        const { r, height } = getCylinderParameters(mercator);
        uv = cartesian2Cylindrical(intersection, height);
        if (mercator) {
          // mercator projection
          uv.t = mercator2Spherical(uv.s, uv.t).t;
        }
      } else if (isCone()) {
        const { height } = getConeParameters();
        uv = cartesian2Conical(intersection, height);
        if (mercator) {
          // mercator projection
          uv.t = mercator2Spherical(uv.s, uv.t).t;
        }
      } else {
        uv = cartesian2Spherical(intersection, globeRadius);
      }

      previousLocation = structuredClone(gpsCoordinates[currentLocation]);
      previousLocation.country = "previous";
      cities.previous = currentLocation;

      gcsForUnknownLocation(uv);

      country = "";
      const position = ch === "g" ? -2 : 0;
      currentLocation = cities.current.at(position);
    } else {
      // clicked outside the globe on the canvas
      // if clicked on the upper half, rotate around forward vector
      if (event.offsetY < canvas.height / 2)
        ch = event.offsetX > canvas.width / 2 ? "B" : "H";
    }
    handleKeyPress(createEvent(ch));
    country = ct;
    setCountryDescription(country);
  });

  /**
   * No context menu when pressing the right mouse button.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event Element: contextmenu event}
   * @event contextmenu
   * @param {MouseEvent} event mouse event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent MouseEvent}
   */
  window.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  /**
   * <p>Double click.</p>
   * The dblclick event firing after click events is native browser behavior, not a WebGL bug.
   * When a user double-clicks, the browser registers the interactions in chronological order:
   * <ul>
   *  <li>pointerdown → pointerup → click → pointerdown → pointerup → click → dblclick</li>
   * </ul>
   * Because the browser cannot predict if a second click is coming, it triggers the first single click immediately.
   * <p>On mobile touchscreens, a double-tap often triggers native browser zoom-to-fit
   * or scroll behaviors instead of a clean application event.</p>
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/dblclick_event Element: dblclick event}
   * @event dblclick
   * @param {MouseEvent} event mouse event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent MouseEvent}
   */
  canvas.addEventListener("dblclick", (event) => {
    const dblclickEvent = new PointerEvent("pointerdown", {
      pointerType: "mouse",
      pointerId: 1,
      clientX: event.clientX,
      clientY: event.clientY,
      bubbles: true,
      cancelable: true,
      buttons: 2, // right button
    });
    event.preventDefault();
    // double click as right click
    // canvas.dispatchEvent(dblclickEvent);

    // or, go back two times, to cancel two clicks
    handleKeyPress(createEvent("G"));
    handleKeyPress(createEvent("G"));
  });

  /**
   * <p>Handle input of {@link GCS} coordinates.</p>
   * The effect is similar to clicking
   * an {@link gcsForUnknownLocation unknown location}.
   * @global
   */
  function handleDMS() {
    const uv = gcs2UV({
      latitude: wrapLatitude(parseDMS(element.latitude.value) || 0),
      longitude: wrapLongitude(parseDMS(element.longitude.value) || 0),
    });

    previousLocation = structuredClone(gpsCoordinates[currentLocation]);
    previousLocation.country = "previous";
    cities.previous = currentLocation;

    gcsForUnknownLocation(uv);

    const ct = country;

    country = "";
    const position = -2;
    currentLocation = cities.current.at(position);

    handleKeyPress(createEvent("g"));
    country = ct;
    setCountryDescription(country);
  }

  /**
   * Set the color of two given {@link GCS} input elements
   * and calls {@link handleDMS} when both latitude and longitude
   * were entered.
   * @param {HTMLInputElement} elem1 first element.
   * @param {HTMLInputElement} elem2 second element.
   * @global
   */
  function setColor(elem1, elem2) {
    const color1 = elem1.style.color;
    const color2 = elem2.style.color;
    if (color1 === "red") {
      elem1.style.color = "black";
      handleDMS();
    } else {
      if (color2 === "red") {
        elem1.style.color = "black";
      }
      elem2.style.color = "red";
    }
  }

  /**
   * Executed when the country &lt;select&gt; is changed.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link setColor callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   * The previous location is set only when both a new latitude and new longitude are entered.
   * Otherwise, the longitude input field is drawn in "red", so the user is warned for entering a new longitude.
   *
   * @event changeLatitudeValue
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.latitude.addEventListener("change", (event) => {
    event.preventDefault();
    event.target.blur();

    const regex = /[^\'°\".\-SNsn0-9\s]+/g;

    // replace anything that IS NOT in the regex with an empty string
    event.target.value = event.target.value.replace(regex, "");

    setColor(element.latitude, element.longitude);
  });

  /**
   * <p>Paste on latitude input.</p>
   * The previous location is set only when both a new latitude and new longitude are entered.
   * Otherwise, the longitude input field is drawn in "red", so the user is warned for entering a new longitude.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/paste_event Element: paste event}
   * @event latitudeClipboardEvent
   * @param {ClipboardEvent} event paste event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/ClipboardEvent ClipboardEvent}
   */
  element.latitude.addEventListener("paste", (event) => {
    const regex = /[^\'°\".\-SNsn0-9\s]+/g;

    event.preventDefault();
    event.target.blur();

    let paste = (event.clipboardData || window.clipboardData).getData("text");
    // replace anything that IS NOT in the regex with an empty string
    paste = paste.replace(regex, "");
    paste = paste.toUpperCase();

    element.latitude.value = paste;

    setColor(element.latitude, element.longitude);
  });

  /**
   * <p>Stop the event from "bubbling" up.</p>
   * We want to ignore keys pressed inside this input.
   * @event latitudeKeydown
   * @param {KeyboardEvent} event keydown event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation Event: stopPropagation() method}
   */
  element.latitude.addEventListener("keydown", (e) => {
    // this stops the event from reaching document or window listeners
    e.stopPropagation();
  });

  /**
   * Executed when the country &lt;select&gt; is changed.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link setColor callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   * The previous location is set only when both a new latitude and new longitude are entered.
   * Otherwise, the latitude input field is drawn in "red", so the user is warned for entering a new latitude.
   *
   * @event changeLongitudeValue
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.longitude.addEventListener("change", (event) => {
    event.preventDefault();
    event.target.blur();

    const regex = /[^\'°\".\-EWew0-9\s]+/g;

    // replace anything that IS NOT in the regex with an empty string
    event.target.value = event.target.value.replace(regex, "");

    setColor(element.longitude, element.latitude);
  });

  /**
   * <p>Paste on longitude input.</p>
   * The previous location is set only when both a new latitude and new longitude are entered.
   * Otherwise, the latitude input field is drawn in "red", so the user is warned for entering a new latitude.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/paste_event Element: paste event}
   * @event longitudeClipboardEvent
   * @param {ClipboardEvent} event paste event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/ClipboardEvent ClipboardEvent}
   */
  element.longitude.addEventListener("paste", (event) => {
    const regex = /[^\'°\".\-EWew0-9\s]+/g;

    event.preventDefault();
    event.target.blur();

    let paste = (event.clipboardData || window.clipboardData).getData("text");
    // replace anything that IS NOT in the regex with an empty string
    paste = paste.replace(regex, "");
    paste = paste.toUpperCase();

    element.longitude.value = paste;

    setColor(element.longitude, element.latitude);
  });

  /**
   * <p>Stop the event from "bubbling" up.</p>
   * We want to ignore keys pressed inside this input.
   * @event longitudeKeydown
   * @param {KeyboardEvent} event keydown event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation Event: stopPropagation() method}
   */
  element.longitude.addEventListener("keydown", (e) => {
    // this stops the event from reaching document or window listeners
    e.stopPropagation();
  });

  /**
   * Set city names of an html &lt;select&gt; element identified by "city".
   * @param {Array<String>} optionNames array of city names.
   */
  function selectCity(optionNames) {
    const sel = element.city;

    let options_str = `<button>
        <selectedcontent></selectedcontent>
      </button>`;

    optionNames.forEach((c, index) => {
      options_str += `<option value="${index}">${c}</option>`;
    });

    sel.innerHTML = options_str;
  }

  /**
   * Sets the {@link currentLocation current location} to the given city.
   * @param {String} c given city.
   */
  function setCurrentLocation(c) {
    previousLocation = structuredClone(gpsCoordinates[currentLocation]);
    previousLocation.country = "previous";
    cities.previous = currentLocation;
    currentLocation = c;
    handleKeyPress(createEvent("O"));
  }

  /**
   * <p>Handle search input for selecting cities.</p>
   * The input is processed by a {@link searchPredicate search predicate}
   * that filters the current set of {@link cities}.
   * The effect is similar to clicking
   * an {@link gcsForUnknownLocation unknown location}.
   * <p>The keydown event is fired when a key is pressed.</p>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   * @event searchKeydown
   * @param {KeyboardEvent} event keydown event.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event Element: keydown event}
   */
  element.search.addEventListener("keydown", (event) => {
    event.stopPropagation();
    element.search.style.color = "black";
    if (event.key === "Enter") {
      addSymbolInCountry(searchResult);
      searchResult = [];
      if (element.search.value.length >= 3) {
        const str = element.search.value.toLowerCase();
        searchResult = cities.current.filter((c) => searchPredicate(c, str));
      }
      if (searchResult.length > 0) {
        // sort city names by length to get the shortest match first
        // searchResult.sort((a, b) => a.length - b.length);
        // searchResult.sort((a, b) => a.localeCompare(b));
        [searchResult, ,] = sortCitiesByDate(searchResult);
        addSymbolInCountry(searchResult, "🔎");
        // alert(result.join("\n"));
        selectCity(searchResult);
        const city = searchResult[0];
        event.target.blur();
        // element.search.value = city;
        element.city.selected = city;
        setCurrentLocation(city);
        displayLocations();
      } else {
        // city not found, try to find it by name ignoring case and diacritics
        element.search.style.color = "red";
        element.search.value = "Not found";
      }
    }
  });

  /**
   * <p>The input event fires when the value of an &lt;input&gt;, &lt;select&gt;, or &lt;textarea&gt; element
   * has been changed as a direct result of a user action
   * (such as typing in a textbox or checking a checkbox).</p>
   * Erases the select search {@link element} if the current value is completely empty.
   * @event searchInput
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event Element: input event}
   */
  element.search.addEventListener("input", (event) => {
    if (event.target.value === "") {
      element.city.innerHTML = '<option value="0">Empty</option>';
      addSymbolInCountry(searchResult);
      searchResult = [];
    }
  });

  /**
   * @summary Executed when the city element is changed.
   * <p>Appends an event listener for events whose type attribute value is change.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event changeCity
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event HTMLElement: change event}
   */
  element.city.addEventListener("change", (event) => {
    if (element) {
      const cityName = element.city.options[element.city.value].text;
      setCurrentLocation(cityName);
      // element.search.value = cityName;
    }
  });
}

/**
 * Sets up an interval to check for key presses every delay ms.
 * This is useful for simulating key presses or for periodic updates.
 * The interval will call the {@link handleKeyPress} function with a simulated event
 * that has the key 'g' pressed, which is used to trigger the next location in the timeline.
 * This is particularly useful for testing or for automatically cycling through locations.
 * @param {Number} [delay=4000] - The interval time in milliseconds.
 * Defaults to 4000 milliseconds (4 seconds).
 * This function will repeatedly call {@link handleKeyPress} with a simulated event
 * that has the key 'g' pressed, effectively simulating a key press every delay ms.
 * @return {Number} The ID of the interval that can be used to clear it later.
 * This ID can be passed to `clearInterval()` to stop the animation.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval Window: setInterval() method}
 * @see {@link createEvent}
 */
function startAnimation(delay = 4000) {
  return window.setInterval(() => {
    // Set interval for checking
    handleKeyPress(createEvent("g"));
  }, delay);
}

// export for using in the html file.
window.zoomIn = zoomIn;
window.zoomOut = zoomOut;
window.nextTexture = nextTexture;
window.previousTexture = previousTexture;
window.nextLevel = nextLevel;
window.previousLevel = previousLevel;

/**
 * Code to actually render our geometry.
 * Draws axes, applies texture, then draws lines.
 */
function draw() {
  // clear the framebuffer
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

  if (selector.axes) drawAxes();
  if (selector.texture) drawTexture();
  if (selector.lines) drawLines();
  if (selector.equator) drawParallel();
  if (selector.locations && isMap) drawLocations();
  drawLinesOnImage();
  if (selector.locations && isMap) drawLocationsOnImage();
}

/**
 * Returns a new scale model matrix, which applies {@link mscale}.
 * @returns {mat4} model matrix.
 */
function getModelMatrix() {
  return mscale != 1
    ? mat4.multiply(
        [],
        modelMatrix,
        mat4.fromScaling([], vec3.fromValues(mscale, mscale, mscale)),
      )
    : modelMatrix;
}

/**
 * <p>Texture render the current model.</p>
 * Uses the {@link lightingShader}.
 *
 * <p>If the attribute "a_TexCoord" is not defined in the vertex shader,
 * texture coordinates will be calculated pixel by pixel
 * in the fragment shader.</p>
 *
 * <p> We can also set a uniform attribute (u_mercator) in the shader,
 * for using a {@link https://hrcak.srce.hr/file/239690 Mercator projection}
 * instead of an {@link https://en.wikipedia.org/wiki/Equirectangular_projection equirectangular projection}.</p>
 */
function drawTexture() {
  // bind the shader
  gl.useProgram(lightingShader);

  // get the index for the a_Position attribute defined in the vertex shader
  const positionIndex = gl.getAttribLocation(lightingShader, "a_Position");
  if (positionIndex < 0) {
    console.log("Failed to get the storage location of a_Position");
    return;
  }

  const normalIndex = gl.getAttribLocation(lightingShader, "a_Normal");
  if (normalIndex < 0) {
    console.log("Failed to get the storage location of a_Normal");
    return;
  }

  const texCoordIndex = gl.getAttribLocation(lightingShader, "a_TexCoord");
  noTexture = texCoordIndex < 0;

  const u_mercator = gl.getUniformLocation(lightingShader, "u_mercator");
  gl.uniform1i(u_mercator, mercator);

  // "enable" the a_position attribute
  gl.enableVertexAttribArray(positionIndex);
  gl.enableVertexAttribArray(normalIndex);
  // texture coordinates can be calculated in the fragment shader
  if (!noTexture) gl.enableVertexAttribArray(texCoordIndex);

  // bind buffers for points
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexNormalBuffer);
  gl.vertexAttribPointer(normalIndex, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, texCoordBuffer);
  if (!noTexture)
    gl.vertexAttribPointer(texCoordIndex, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);

  // set uniform in shader for projection * view * model transformation
  let loc = gl.getUniformLocation(lightingShader, "model");
  gl.uniformMatrix4fv(loc, false, getModelMatrix());
  loc = gl.getUniformLocation(lightingShader, "view");
  gl.uniformMatrix4fv(loc, false, viewMatrix);
  loc = gl.getUniformLocation(lightingShader, "projection");
  gl.uniformMatrix4fv(loc, false, projection);
  loc = gl.getUniformLocation(lightingShader, "normalMatrix");
  gl.uniformMatrix3fv(
    loc,
    false,
    makeNormalMatrixElements(modelMatrix, viewMatrix),
  );

  loc = gl.getUniformLocation(lightingShader, "lightPosition");
  gl.uniform4f(loc, ...lightPosition);

  // light and material properties
  loc = gl.getUniformLocation(lightingShader, "lightProperties");
  gl.uniformMatrix3fv(loc, false, lightPropElements.white_light);
  loc = gl.getUniformLocation(lightingShader, "materialProperties");
  gl.uniformMatrix3fv(loc, false, matPropElements.shiny_brass);
  loc = gl.getUniformLocation(lightingShader, "shininess");
  gl.uniform1f(loc, shininess.at(-1));

  // need to choose a texture unit, then bind the texture to TEXTURE_2D for that unit
  const textureUnit = 1;
  gl.activeTexture(gl.TEXTURE0 + textureUnit);
  gl.bindTexture(gl.TEXTURE_2D, textureHandle);
  loc = gl.getUniformLocation(lightingShader, "sampler");
  gl.uniform1i(loc, textureUnit);

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  if (theModel.indices) {
    gl.drawElements(
      gl.TRIANGLES,
      theModel.indices.length,
      theModel.indices.constructor === Uint32Array
        ? gl.UNSIGNED_INT
        : gl.UNSIGNED_SHORT,
      0,
    );
  } else {
    gl.drawArrays(gl.TRIANGLES, 0, theModel.vertexPositions.length / 3);
  }

  gl.disableVertexAttribArray(positionIndex);
  gl.disableVertexAttribArray(normalIndex);
  if (!noTexture) gl.disableVertexAttribArray(texCoordIndex);
  gl.useProgram(null);
}

/**
 * <p>Draws the lines: {@link lineBuffer mesh} + {@link normalBuffer normals}.</p>
 * Uses the {@link colorShader} with colors defined in a {@link colorTable}.
 * <p>This code takes too long on mobile - too many API calls.</p>
 * <pre>
 *  // draw edges
 *  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
 *  gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
 *  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
 *  for (let i = 0; i < theModel.indices.length; i += 3) {
 *      // offset - two bytes per index (UNSIGNED_SHORT)
 *      gl.drawElements(gl.LINE_LOOP, 3, gl.UNSIGNED_SHORT, i * 2);
 *  }
 * </pre>
 * The solution is having a single {@link lineBuffer buffer} with all lines,
 * which was set in {@link createModel}.
 * @see {@link https://stackoverflow.com/questions/47232671/how-gl-drawelements-find-the-corresponding-vertices-array-buffer How gl.drawElements "find" the corresponding vertices array buffer?}
 */
function drawLines() {
  // bind the shader
  gl.useProgram(colorShader);

  const positionIndex = gl.getAttribLocation(colorShader, "a_Position");
  if (positionIndex < 0) {
    console.log("Failed to get the storage location of a_Position");
    return;
  }

  const a_color = gl.getAttribLocation(colorShader, "a_Color");
  if (a_color < 0) {
    console.log("Failed to get the storage location of a_Color");
    return;
  }

  // use yellow as line color in the colorShader
  gl.vertexAttrib4f(a_color, ...colorTable.normal);

  // "enable" the a_position attribute
  gl.enableVertexAttribArray(positionIndex);

  //  ------------ draw triangle borders
  // set transformation to projection * view * model
  const loc = gl.getUniformLocation(colorShader, "transform");
  const transform = mat4.multiply(
    [],
    projection,
    mat4.multiply([], viewMatrix, getModelMatrix()),
  );
  gl.uniformMatrix4fv(loc, false, transform);

  // draw edges - single pre-computed lineBuffer
  const len = theModel.indices
    ? theModel.indices.length
    : theModel.vertexPositions.length;
  gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
  gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.LINES, 0, 2 * len);

  // draw normals
  gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
  gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.LINES, 0, 2 * theModel.vertexPositions.length);

  gl.disableVertexAttribArray(positionIndex);
  gl.useProgram(null);
}

/**
 * <p>Draws the axes. </p>
 * Uses the {@link colorShader}.
 */
function drawAxes() {
  // bind the shader
  gl.useProgram(colorShader);

  const positionIndex = gl.getAttribLocation(colorShader, "a_Position");
  if (positionIndex < 0) {
    console.log("Failed to get the storage location of a_Position");
    return;
  }

  const colorIndex = gl.getAttribLocation(colorShader, "a_Color");
  if (colorIndex < 0) {
    console.log("Failed to get the storage location of a_Color");
    return;
  }

  gl.enableVertexAttribArray(positionIndex);
  gl.enableVertexAttribArray(colorIndex);
  // draw axes (not transformed by model transformation)
  gl.bindBuffer(gl.ARRAY_BUFFER, axisBuffer);
  gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, axisColorBuffer);
  gl.vertexAttribPointer(colorIndex, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);

  // set transformation to projection * view only for extrinsic
  const loc = gl.getUniformLocation(colorShader, "transform");
  const transform = mat4.multiply([], projection, viewMatrix);
  // set transformation to projection * view * model for intrinsic
  if (selector.intrinsic) {
    mat4.multiply(transform, transform, modelMatrix);
  }
  gl.uniformMatrix4fv(loc, false, transform);

  // draw axes
  gl.drawArrays(gl.LINES, 0, 6);

  // unbind shader and "disable" the attribute indices
  // (not really necessary when there is only one shader)
  gl.disableVertexAttribArray(positionIndex);
  gl.disableVertexAttribArray(colorIndex);
  gl.useProgram(null);
}

/**
 * <p>Draws a {@link parallelBuffer parallel} and a {@link meridianBuffer meridian}. </p>
 * Uses the {@link colorShader} with colors defined in a {@link colorTable}.
 */
function drawParallel() {
  // bind the shader
  gl.useProgram(colorShader);
  const positionIndex = gl.getAttribLocation(colorShader, "a_Position");
  if (positionIndex < 0) {
    console.log("Failed to get the storage location of a_Position");
    return;
  }

  const a_color = gl.getAttribLocation(colorShader, "a_Color");
  if (a_color < 0) {
    console.log("Failed to get the storage location of a_Color");
    return;
  }

  // "enable" the a_position attribute
  gl.enableVertexAttribArray(positionIndex);

  // set transformation to projection * view * model
  const loc = gl.getUniformLocation(colorShader, "transform");
  const transform = mat4.multiply(
    [],
    projection,
    mat4.multiply([], viewMatrix, getModelMatrix()),
  );
  gl.uniformMatrix4fv(loc, false, transform);

  // draw parallel
  if (mercatorVertices) {
    if (loxodrome) gl.vertexAttrib4f(a_color, ...colorTable.great_circle);
    else gl.vertexAttrib4f(a_color, ...colorTable.meridian);
    gl.bindBuffer(gl.ARRAY_BUFFER, parallelBuffer);
    gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.LINE_STRIP, 0, nsegments);
  }

  // draw meridian
  if (loxodrome) gl.vertexAttrib4f(a_color, ...colorTable.loxodrome);
  else gl.vertexAttrib4f(a_color, ...colorTable.meridian);
  gl.bindBuffer(gl.ARRAY_BUFFER, meridianBuffer);
  gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
  gl.drawArrays(
    gl.LINE_STRIP,
    0,
    (isCylinder() || isCone()) && !loxodrome ? 2 : nsegments,
  );

  gl.disableVertexAttribArray(positionIndex);
  gl.useProgram(null);
}

/**
 * <p>Draws all location points on the globe. </p>
 * Uses the {@link colorShader}.
 */
function drawLocations() {
  // bind the shader
  gl.useProgram(colorShader);
  const positionIndex = gl.getAttribLocation(colorShader, "a_Position");
  if (positionIndex < 0) {
    console.log("Failed to get the storage location of a_Position");
    return;
  }

  const colorIndex = gl.getAttribLocation(colorShader, "a_Color");
  if (colorIndex < 0) {
    console.log("Failed to get the storage location of a_Color");
    return;
  }

  // "enable" the a_position attribute
  gl.enableVertexAttribArray(positionIndex);
  gl.enableVertexAttribArray(colorIndex);

  // set transformation to projection * view * model
  let loc = gl.getUniformLocation(colorShader, "transform");
  const transform = mat4.multiply(
    [],
    projection,
    mat4.multiply([], viewMatrix, getModelMatrix()),
  );
  gl.uniformMatrix4fv(loc, false, transform);

  loc = gl.getUniformLocation(colorShader, "pointSize");
  gl.uniform1f(loc, pointSize);

  // draw locations
  gl.bindBuffer(gl.ARRAY_BUFFER, locationsBuffer);
  gl.vertexAttribPointer(positionIndex, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
  gl.vertexAttribPointer(colorIndex, 3, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.POINTS, 0, cities.country.length);

  gl.disableVertexAttribArray(positionIndex);
  gl.disableVertexAttribArray(colorIndex);
  gl.useProgram(null);
}

/**
 * Get texture file names from an html &lt;select&gt; element
 * identified by "textures".
 * @param {Array<String>} optionNames array of texture file names.
 */
function getTextures(optionNames) {
  const initialTexture = optionNames[0];
  optionNames.length = 0;
  [...element.textures.options].map((o) => optionNames.push(o.text));
  optionNames.sort();
  setTextures(optionNames);
  textureCnt = optionNames.indexOf(initialTexture);
}

/**
 * Set texture file names of an html &lt;select&gt; element identified by "textures".
 * @param {Array<String>} optionNames array of texture file names.
 */
function setTextures(optionNames) {
  let options_str = `<button>
        <selectedcontent></selectedcontent>
      </button>`;
  let currentGroup = "";

  /**
   * Add a group for directories, mercator and equirectangular charts.
   * @param {String} group description.
   * @global
   * @see <a href="../images/select.png"><img src="../images/select.png" height="256"></a>
   */
  function addGroup(group) {
    if (currentGroup != group) {
      if (currentGroup) {
        options_str += `</optgroup> <br /> <hr />`;
      }
      options_str += `<optgroup label=${group}>`;
      currentGroup = group;
    }
  }

  optionNames.forEach((img, index) => {
    const splt = img.split("/");
    const fname = splt.pop();
    let path;
    if (splt.length > 0) {
      path = `${splt}/`;
    } else if (img.includes("Mercator")) {
      path = "Mercator Charts";
    } else if (img.includes("world-map")) {
      path = "Equirectangular Charts";
    }
    addGroup(path);
    options_str += `<option value="${index}">${fname}</option>`;
  });

  element.textures.innerHTML = options_str;
}

/**
 * Set range tick dates of an html &lt;range&gt; element identified by "steplist".
 * @param {Array<Number>} optionNames array of timeline dates.
 */
function setRangeTicks(optionNames) {
  const timeline = element.timeline;

  let options_str = "";
  const year = 4;

  const christ = Math.trunc(
    ((-year - optionNames[1]) / (optionNames.at(-2) - optionNames[1])) *
      (optionNames.length - 2),
  );

  optionNames.forEach((date, index) => {
    if (index === 1) {
      options_str += `<option value=${date} label="${Math.abs(
        date,
      )} BC"></option>`;
    } else if (index === optionNames.length - 2) {
      options_str += `<option value=${date} label="${Math.abs(
        date,
      )} AD"></option>`;
    } else if (index === christ) {
      options_str += `<option value=${date} label="${year} BC"></option>`;
    } else {
      if (index > 0 && index < optionNames.length - 1)
        options_str += `<option value=${date}></option>`;
    }
  });

  timeline.min = optionNames[1];
  timeline.max = optionNames.at(-2);
  element.steplist.innerHTML = options_str;
}

/**
 * Set range tick dates of an html &lt;range&gt; element identified by "steplist"
 * for Safari and mobiles.
 * @param {Array<Number>} optionNames array of timeline dates.
 */
function setRangeTicks2(optionNames) {
  // create a container for organization
  const container = document.createElement("div");
  container.id = "tlid";
  container.style.display = "flex"; // aligns them side-by-side
  container.style.gap = "0px"; // adds space between the divs

  const year = 4;
  const len = element.timeline.getBoundingClientRect().width;

  const elem = document.querySelector(".container");
  const computedStyle = window.getComputedStyle(elem);
  const fontSizeString = computedStyle.getPropertyValue("font-size");
  const fontSizeNum = parseFloat(fontSizeString);

  const christ = Math.trunc(
    ((-year - optionNames[1]) / (optionNames.at(-2) - optionNames[1])) * len,
  );

  const clen = fontSizeNum * 5;

  const dates = [
    {
      date: `${Math.abs(optionNames[1])} BC`,
      padding: christ - clen,
    },
    { date: `${year} BC`, padding: len - christ - clen },
    {
      date: `${optionNames[optionNames.length - 2]} AD`,
      padding: 0,
    },
  ];

  // loop to create 3 divs with dates
  for (const d of dates) {
    const newDiv = document.createElement("div");
    newDiv.textContent = d.date;
    newDiv.style.marginRight = `${d.padding}px`;
    newDiv.style.color = "red";

    container.appendChild(newDiv);
  }
  const referenceElement = document.querySelector("#steplist");
  const existing = document.querySelector("#tlid");
  if (existing) {
    existing.replaceWith(container);
  } else {
    referenceElement.insertAdjacentElement("afterend", container);
  }
}

/**
 * <p>Sort an array of {@link gpsCoordinates} by
 * {@link sortCitiesByDate date} and
 * {@link sortCitiesByLongitude longitude}.</p>
 * The sorted arrays are stored in the {@link cities} object,
 * which has the following properties:
 * <ul>
 *  <li>byDate: an array of city names sorted by date.</li>
 *  <li>byLongitude: an array of city names sorted by longitude.</li>
 *  <li>timeline: an array of dates corresponding to the cities in byDate.</li>
 *  <li>longitude: an array of longitudes corresponding to the cities in byLongitude.</li>
 *  <li>nameToDate: a mapping from city names to their corresponding dates.</li>
 *  <li>nameToLongitude: a mapping from city names to their corresponding longitudes.</li>
 * </ul>
 * @param {Array<gpsCoordinates>} [data=cities.byLongitude] array of gpsCoordinates objects.
 * @see {@link sortCitiesByDate}
 * @see {@link sortCitiesByLongitude}
 */
function sortCities(data = cities.byLongitude) {
  [cities.byDate, cities.timeline, cities.nameToDate] = sortCitiesByDate(data);
  [cities.byLongitude, cities.longitude, cities.nameToLongitude] =
    sortCitiesByLongitude(data);
}

/**
 * <p>Loads the {@link image texture image} and {@link gpsCoordinates} asynchronously
 * and defines its {@link ImageLoadCallback load callback function}.</p>
 * @param {Event} event load event.
 * @callback WindowLoadCallback
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/load_event load event}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/Image Image() constructor}
 * @see {@link https://web.cse.ohio-state.edu/~shen.94/581/Site/Slides_files/texture.pdf Texture Mapping}
 * @see {@link https://www.evl.uic.edu/pape/data/Earth/ Earth images}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch Using the Fetch API}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse JSON.parse()}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys Object.keys()}
 * @event load
 */
window.addEventListener("load", (event) => {
  fetch(`${location.protocol}/cwdc/13-webgl/extras/locations.json`)
    .then((response) => response.text())
    .then((json) => {
      gpsCoordinates = JSON.parse(json);

      cities.byLongitude = Object.keys(gpsCoordinates);
      cities.current = cities.byLongitude;
      sortCities(cities.byLongitude);
      currentLocation =
        cities.current[Math.floor(Math.random() * cities.current.length)];

      image = new Image();

      /**
       * <p>Callback after a new texture {@link image} is loaded.</p>
       * When called for the first time, it starts the animation.
       * Otherwise, just loads a new texture.
       * @callback ImageLoadCallback
       */
      image.onload = function () {
        // chain the animation or load a new texture
        if (typeof theModel === "undefined") {
          if (!element.php.checked) {
            getTextures(imageFilename);
            startForReal(image);
          } else {
            readFileNames
              .then((arr) => {
                const initialTexture = imageFilename[0];
                if (arr.length > 0) {
                  imageFilename.splice(0, imageFilename.length, ...arr.sort());
                }
                setTextures(imageFilename);
                textureCnt = imageFilename.indexOf(initialTexture);
                startForReal(image);
              })
              .catch((error) => {
                console.log(`${error}`);
                // don't return anything => execution goes the normal way
                // in case server does not run php
                getTextures(imageFilename);
                startForReal(image);
              });
          }
        } else {
          newTexture(image);
          draw();
        }
      };
      // starts loading the image asynchronously
      image.src = `./textures/${imageFilename[0]}`;
      mercator = imageFilename[0].includes("Mercator");
      isMap = checkForMapTexture(imageFilename[0]);
      document.getElementById("mercator").checked = mercator;
    })
    .catch((err) => {
      console.error(err);
    });
});

/**
 * <p>Sets up all buffers for the given (triangulated) model (shape).</p>
 *
 * Uses the webgl {@link vertexBuffer vertex buffer},
 * {@link normalBuffer normal buffer}, {@link texCoordBuffer texture buffer}
 * and {@link indexBuffer index buffer}, created in {@link startForReal}.<br>
 * Then, binds each one of them as an array buffer and copies the corresponding shape array data to them.
 *
 * <p>Also, the Euler characteristic for the model is:</p>
 * <ul>
 *  <li>χ = 2 − 2g − b </li>
 * </ul>
 * for a surface with g handles and b boundaries.
 *
 * <p>The number of triangles must be even for a valid triangulation of the sphere:</p>
 * <ul>
 *  <li> V - E + T = 2 ({@link https://en.wikipedia.org/wiki/Sphere sphere}) </li>
 *  <li> V - E + T = 1 ({@link https://en.wikipedia.org/wiki/Trefoil_knot trefoil knot}) </li>
 *  <li> V - E + T = 0 ({@link https://en.wikipedia.org/wiki/Torus torus}) </li>
 * </ul>
 *
 * @param {Object} model model descriptor.
 * @property {modelData} model.shape a <a href="https://en.wikipedia.org/wiki/Boundary_representation">BREP</a> model
 *                    given as an <a href="https://math.hws.edu/graphicsbook/c3/s4.html">IFS</a>.
 * @property {String} model.name="" model name.
 * @property {Number | null} model.chi=2 model <a href="https://en.wikipedia.org/wiki/Euler_characteristic">Euler Characteristic</a>.
 * @property {Number} model.poly=0 initial polyhedron for subdivision:<br>
 *     0 - dodecahedron, <br>
 *     1 - icosahedron, <br>
 *     2 - octahedron, <br>
 *     3 - tetrahedron.
 * @property {Boolean} model.fix_uv=false whether to change uv texture coordinates.
 * @returns {modelData|module:polyhedron~polyData} shape.
 * @see {@link https://en.wikipedia.org/wiki/Platonic_solid Platonic solid}
 * @see {@link https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/pages/lecture-notes/ Geometry Of Manifolds}
 * @see {@link https://nrich.maths.org/1384 Euler's Formula and Topology}
 * @see <a href="http://hans.munthe-kaas.no/protect/Conway/7_Euler s Map Theorem.pdf">Euler’s Map Theorem</a>
 * @see {@link https://math.stackexchange.com/questions/3571483/euler-characteristic-of-a-polygon-with-a-hole Euler characteristic of a polygon with a hole}
 *
 */
function createModel({ shape, name = "", chi = 2, poly = 0, fix_uv = false }) {
  if (typeof shape === "undefined") {
    setUVfix(true);
    if (poly === 0) {
      shape = selector.hws
        ? new Polyhedron(fix_uv).dodecahedronHWS({
            n: numSubdivisions,
          })
        : new Polyhedron(fix_uv).dodecahedron({
            n: numSubdivisions,
          });
    } else if (poly === 1) {
      shape = selector.hws
        ? new Polyhedron(fix_uv).icosahedronHWS({
            n: numSubdivisions,
          })
        : new Polyhedron(fix_uv).icosahedron({
            n: numSubdivisions,
          });
    } else if (poly === 2) {
      shape = selector.hws
        ? new Polyhedron(fix_uv).octahedronHWS({
            n: numSubdivisions,
          })
        : new Polyhedron(fix_uv).octahedron({
            n: numSubdivisions,
          });
    } else if (poly === 3) {
      shape = selector.hws
        ? new Polyhedron(fix_uv).tetrahedronHWS({
            n: numSubdivisions,
          })
        : new Polyhedron(fix_uv).tetrahedron({
            n: numSubdivisions,
          });
    }
    maxSubdivisions = shape.maxSubdivisions;
  } else {
    setUVfix(name == "spherend");
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, shape.vertexPositions, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, vertexNormalBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, shape.vertexNormals, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, texCoordBuffer);

  if (["capsule"].includes(name)) {
    rotateUTexture(shape, 90);
  }

  if (!noTexture && !shape.vertexMercatorCoords && name.includes("sphere")) {
    setMercatorCoordinates(shape);
  }

  gl.bufferData(
    gl.ARRAY_BUFFER,
    mercator && shape.vertexMercatorCoords
      ? shape.vertexMercatorCoords
      : shape.vertexTextureCoords,
    gl.STATIC_DRAW,
  );

  const nv = shape.vertexPositions.length;
  normal = new Float32Array(6 * nv);
  for (let i = 0, k = 0; i < nv; i += 3, k += 6) {
    for (let j = 0; j < 3; j++) {
      normal[j + k] = shape.vertexPositions[i + j];
      normal[j + k + 3] =
        normal[j + k] + (0.1 / mscale) * shape.vertexNormals[i + j];
    }
  }

  // number of faces: ni / 3
  // number of edges: ni
  // number of endpoints: ni * 6
  if (shape.indices) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, shape.indices, gl.STATIC_DRAW);

    const ni = shape.indices.length;
    lines = new Float32Array(18 * ni);
    for (let i = 0, k = 0; i < ni; i += 3, k += 18) {
      for (let j = 0; j < 3; j++) {
        const v1 = shape.vertexPositions[shape.indices[i] * 3 + j];
        const v2 = shape.vertexPositions[shape.indices[i + 1] * 3 + j];
        const v3 = shape.vertexPositions[shape.indices[i + 2] * 3 + j];

        lines[j + k] = v1;
        lines[j + k + 3] = v2;

        lines[j + k + 6] = v2;
        lines[j + k + 9] = v3;

        lines[j + k + 12] = v3;
        lines[j + k + 15] = v1;
      }
    }
  } else {
    const ni = shape.vertexPositions.length;
    lines = new Float32Array(18 * ni);
    for (let i = 0, k = 0; i < ni; i += 3, k += 18) {
      for (let j = 0; j < 3; j++) {
        const v1 = shape.vertexPositions[i * 3 + j];
        const v2 = shape.vertexPositions[(i + 1) * 3 + j];
        const v3 = shape.vertexPositions[(i + 2) * 3 + j];

        lines[j + k] = v1;
        lines[j + k + 3] = v2;

        lines[j + k + 6] = v2;
        lines[j + k + 9] = v3;

        lines[j + k + 12] = v3;
        lines[j + k + 15] = v1;
      }
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, lines, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, normal, gl.STATIC_DRAW);

  const obj = document.getElementById("object");

  const faces = shape.indices
    ? shape.indices.length / 3
    : shape.vertexPositions.length / 9;
  let edges = (faces * 3) / 2;
  let vertices = faces / 2 + chi;
  const vertReal = shape.vertexPositions.length / 3;

  if (chi === null) {
    edges = `??`;
    vertices = `??`;
  }

  if (name == "ring") {
    edges = (faces * 3) / 2 + chi;
    vertices = edges - faces;
  }

  obj.innerHTML = `(${faces} ▲, ${edges} ―, ${vertices} •, ${vertReal} 🔴)`;
  return shape;
}

/**
 * Returns whether a given value is a power of two.
 * @param {Number} value number to check.
 * @returns {Boolean} true if value is a power of two: value = 2<sup>n</sup>
 */
function isPowerOf2(value) {
  return (value & (value - 1)) === 0;
}

/**
 * <p>Return an array with n points on a loxodrome (rhumb line) from loc1
 * to loc2, by using linear interpolation on the Mercator chart.</p>
 * While a loxodrome is as a straight line on a Mercator projection,
 * it is a non-linear, curved line on an Equirectangular projection.
 * <p>Loxodromic interpolation follows a path of
 * constant bearing (azimuth) and it crosses all meridians at the same angle.</p>
 * When crossing the antimeridian, the longitude difference (Δλ)
 * must represent the shortest angular distance.
 * A possible approach is using longitude values outside the [-180,180] range.
 * <ul>
 * <li>E.g., a line with two points with longitude values 170 and -150 (210)
 * should cross the antimeridian when rendered, because it is the shortest distance.</li>
 * </ul>
 * <p>A loxodrome on a cylinder is
 * the shortest distance (geodesic) between two points.
 * This is because a cylinder is a developable surface
 * (has a {@link https://www.youtube.com/watch?v=UYiAlYlSwBo Gaussian curvature} of zero),
 * which means it can be "unrolled" into a flat 2D plane without any distortion.
 * On a standard vertical cylinder of radius 'r',
 * this path is a circular helix, which has constant curvature and constant torsion.
 * </p>
 * @param {gpsCoordinates} loc1 first location with latitude and longitude.
 * @param {gpsCoordinates} loc2 second location with latitude and longitude.
 * @param {Number} [n={@link nsegments}] number of points.
 * @return {Float32Array} points on the loxodrome.
 * @see {@link https://en.wikipedia.org/wiki/Rhumb_line Rhumb line}
 * @see {@link https://www.whitman.edu/Documents/Academics/Mathematics/2016/Vezie.pdf A Comparative Analysis of Rhumb Lines and Great Circles}
 * @see {@link https://en.wikipedia.org/wiki/Gaussian_curvature Gaussian curvature}
 * @see <img src="../images/loxodrome.png">
 * @see <figure>
 *      <a href="../images/Seattle-London.png"><img src="../images/Seattle-London.png" height="256"></a>
 *      <a href="../images/Seattle-London-map.png"><img src="../images/Seattle-London-map.png" height="256"></a>
 *      <a href="../images/cylinder.png"><img src="../images/cylinder.png" height="256"></a>
 *      <a href="../images/cone-loxodrome.png"><img src="../images/cone-loxodrome.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Seattle - London (7707 km, 87.21°)</figcaption>
 *      </figure>
 * @see <figure>
 *      <a href="../images/San Francisco-Doolittle Raid, 7333 km, bearing 268.10° (orthodrome in cyan, loxodrome in magenta).png">
 *      <img src="../images/San Francisco-Doolittle Raid, 7333 km, bearing 268.10° (orthodrome in cyan, loxodrome in magenta).png" height="256"></a>
 *      <a href="../images/Doolittle.png"><img src="../images/Doolittle.png" height="256"></a>
 *      <a href="../images/antimeridian_crossing-map.png"><img src="../images/antimeridian_crossing-map.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Antimeridian crossing fixed <br> San Francisco - Doolittle Raid (7333 km, 268.10°)</figcaption>
 *      </figure>
 */
function pointsOnLoxodrome(loc1, loc2, n = nsegments) {
  if (!mercator) {
    return pointsOnLoxodrome2(loc1, loc2);
  }

  const dlong = loc2.longitude - loc1.longitude;
  const loc22 = getLatLon(loc2);
  // antimeridian crossing testing
  if (dlong > 180) {
    loc22.longitude -= 360;
  } else if (dlong < -180) {
    loc22.longitude += 360;
  }
  const ds = 1 / (n - 1);
  const p1 = vec2.create();
  const p2 = vec2.create();
  const q = vec2.create();
  const uv = { s: 0, t: 0 };
  const uv1 = gcs2UV(loc1);
  const uv2 = gcs2UV(loc22);
  const arr = new Float32Array(3 * n);
  if (mercator) {
    // mercator projection is not a linear transformation
    uv1.t = spherical2Mercator(uv1.s, uv1.t).y;
    uv2.t = spherical2Mercator(uv2.s, uv2.t).y;
  }
  vec2.set(p1, uv1.s, uv1.t);
  vec2.set(p2, uv2.s, uv2.t);

  for (let i = 0, j = 0; i < n; ++i, j += 3) {
    // q = p1 + t (p2-p1)
    // linear interpolation in the projection plane (not on the sphere)
    vec2.lerp(q, p1, p2, i * ds); // q ∈ [0, 1]
    uv.s = q[0];
    uv.t = q[1];

    let p;
    if (isCylinder()) {
      const [r, phi, y] = UV2Cylindrical(uv, false);
      p = cylindrical2Cartesian(r * dr, phi, y);
    } else if (isCone()) {
      const [r, h, phi, y] = UV2Conical(uv, false);
      p = conical2Cartesian(r * dr, h, phi, y);
    } else {
      if (mercator) {
        uv.t = mercator2Spherical(...q).t;
      }
      // equirectangular projection
      p = spherical2Cartesian(...UV2Spherical(uv), globeRadius * dr);
    }
    arr.set(p, j);
  }
  return arr;
}

/**
 * <p>Parametrization of a loxodrome.</p>
 * <p>Return the longitude on a rhumb line at latitude, <eM>lat</em>,
 * given the latitude, <em>lat0</em>, and longitude, <em>long0</em>,
 * at the beginning of the line and its <em>bearing</em> angle.</p>
 * A rhumb line is a curve that crosses all meridians at the same angle.
 * <ul>
 *    <li>tg(90°-θ) = cotg(θ) = 1 / tg(θ) = Δλ / Δψ</li>
 *    <li>ℓ<sub>α</sub>: (0,π) ⟶ 𝕊<sub>2</sub>
 *    <li>Z up</li>
 *    <ul>
 *      <li>φ ↦ (r cos(θ<sub>α</sub>(φ)) sin(φ), r sin(θ<sub>α</sub>(φ)) sin(φ), r cos(φ))</li></li>
 *    </ul>
 *    <li>Y up (north pole)</li>
 *    <ul>
 *      <li>φ ↦ (r cos(θ<sub>α</sub>(φ)) sin(φ), -r cos(φ), -r sin(θ<sub>α</sub>(φ)) sin(φ))</li></li>
 *    </ul>
 *    <li>θ<sub>α</sub>(φ) = θ₀ + tan (α) [ln (cot (φ/2)) − ln (cot (φ₀/2))]</li>
 * </ul>
 * @param {Number} lat0 {@link GCS gcs} latitude of the starting point, in degrees.
 * @param {Number} long0 {@link GCS gcs} longitude of the starting point, in degrees.
 * @param {Number} lat {@link GCS gcs} latitude of the point to compute, in degrees.
 * @param {Number} bearing in degrees, with 0° being north and increasing clockwise.
 * @returns {Array<Number,Number>} longitude and latitude of the point on the loxodrome in radians.
 * @see {@link https://math.ucr.edu/~res/math153-2020/week7/unit08/history08a.pdf Loxodromes}
 */
function longitudeOnRhumbLine(long0, lat0, lat, bearing) {
  long0 = toRadian(long0 + 180);
  lat0 = toRadian(lat0 + 90);
  lat = toRadian(lat + 90);
  bearing = toRadian(bearing);
  const long =
    long0 +
    Math.tan(bearing) * Math.log(Math.tan(lat0 / 2) / Math.tan(lat / 2));

  return [long, lat];
}

/**
 * <p>Return the longitude on a loxodrome at latitude, <eM>lat</em>,
 * given the latitude, <em>lat0</em>, and longitude, <em>long0</em>,
 * at the beginning of the line and its <em>bearing</em> angle.</p>
 * A loxodrome is a curve that crosses all meridians at the same angle.
 * On a Mercator projection, a loxodrome is a straight line,
 * and this function uses this property to compute the longitude at the given latitude.
 * <p>Note: this function is identical to {@link longitudeOnRhumbLine}</p>
 * @param {Number} lat0 {@link GCS gcs} latitude of the starting point, in degrees.
 * @param {Number} long0 {@link GCS gcs} longitude of the starting point, in degrees.
 * @param {Number} lat {@link GCS gcs} latitude of the point to compute, in degrees.
 * @param {Number} bearing in degrees, with 0° being north and increasing clockwise.
 * @returns {Array<Number,Number>} longitude and latitude of the point on the loxodrome in radians.
 * @see {@link https://grokipedia.com/page/loxodromic_navigation Loxodromic navigation}
 */
function longitudeOnLoxodrome(long0, lat0, lat, bearing) {
  long0 = toRadian(long0 + 180);
  bearing = toRadian(bearing);
  const long = long0 + Math.tan(bearing) * diffMercator(lat, lat0);
  lat = toRadian(lat + 90);

  return [long, lat];
}

/**
 * <p>Return an array with n points on a loxodrome (rhumb line) from loc1
 * to loc2 on a sphere, by using a {@link longitudeOnRhumbLine parametrization}
 * of the loxodrome.</p>
 * The loxodrome path is calculated in 3D onto the sphere, and not using the planar chart.
 * Therefore, the correct curve will be traced even for an equirectangular cylindrical projection,
 * as opposed to {@link pointsOnLoxodrome}, which is faster but intended to Mercator projections.
 * @param {gpsCoordinates} loc1 first location with latitude and longitude.
 * @param {gpsCoordinates} loc2 second location with latitude and longitude.
 * @param {Number} [n={@link nsegments}] number of points.
 * @returns {Float32Array} array with cartesian coordinates.
 * @see {@link https://www.atractor.pt/mat/loxodromica/saber_parametrizacao1-_en.html Parametrization of the loxodrome}
 * @see <figure>
 *      <a href="../images/Cape_Horn-Kurgan-sphere.png"><img src="../images/Cape_Horn-Kurgan-sphere.png" height="256"></a>
 *      <a href="../images/Cape_Horn-Kurgan-map.png"><img src="../images/Cape_Horn-Kurgan-map.png" height="256"></a>
 *      <a href="../images/Cape_Horn-Kurgan-cylinder.png"><img src="../images/Cape_Horn-Kurgan-cylinder.png" height="256"></a>
 *      <a href="../images/Cape_Horn-Kurgan-cone.png"><img src="../images/Cape_Horn-Kurgan-cone.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Cape Horn - Kurgan (17150 km, 44.51°)</figcaption>
 *      </figure>
 */
function pointsOnLoxodrome2(loc1, loc2, n = nsegments) {
  const lat1 = clamp(loc1.latitude, -maxLatitude, maxLatitude);
  const long1 = loc1.longitude;
  const dlong = loc2.longitude - long1;
  const dlat = loc2.latitude - lat1;
  const arr = new Float32Array(3 * n);
  const bearing = bearingAngle(loc1, loc2);
  const ds = 1 / (n - 1);
  let p = vec3.create();
  if (isZero(dlat)) {
    for (let i = 0, j = 0; i < n; ++i, j += 3) {
      const longi = long1 + i * ds * dlong;
      const uv = gcs2UV({ longitude: longi, latitude: lat1 });
      if (isCylinder()) {
        vec3.set(p, ...cylindrical2Cartesian(...UV2Cylindrical(uv)));
      } else if (isCone()) {
        vec3.set(p, ...conical2Cartesian(...UV2Conical(uv)));
      } else {
        vec3.set(p, ...spherical2Cartesian(...UV2Spherical(uv), globeRadius));
      }
      arr.set(p, j);
    }
  } else {
    for (let i = 0, j = 0; i < n; ++i, j += 3) {
      const lati = lat1 + i * ds * dlat;
      const [long, lat] = longitudeOnRhumbLine(-long1, lat1, lati, bearing);
      //                  longitudeOnLoxodrome(-long1, lat1, lati, bearing);
      if (isCylinder()) {
        const { r, height } = getCylinderParameters(false);
        p = cylindrical2Cartesian(
          r * dr,
          -long - Math.PI, // s ∈ [0, 2π)
          (lat / Math.PI - 0.5) * height, // y ∈ [-height/2, height/2]
        );
      } else if (isCone()) {
        const { r, height } = getConeParameters();
        p = conical2Cartesian(
          r,
          height,
          -long - Math.PI, // s ∈ [0, 2π)
          (lat / Math.PI - 0.5) * height, // y ∈ [-height/2, height/2]
        );
      } else {
        vec3.set(p, ...spherical2Cartesian(-long, -lat, globeRadius));
      }
      arr.set(p, j);
    }
  }
  return arr;
}

/**
 * Calculate the destination point given the starting point,
 * bearing angle and distance to travel.
 * <pre>
 * Formula:   φ2 = φ1 + δ ⋅ cos θ
 *            Δψ = ln( tan(π/4 + φ2/2) / tan(π/4 + φ1/2) )
 *            q = Δφ / Δψ (or cos φ for E-W line)
 *            Δλ = δ ⋅ sin θ / q
 *            λ2 = λ1 + Δλ
 *
 * where:     δ is angular distance,
 *            θ is the bearing angle
 *            φ is geodetic latitude,
 *            ψ is isometric latitude,
 *            λ is longitude,
 *            Δλ is taking shortest route (<180°),
 *            ln is natural log, R is the earth’s radius
 *
 * Doolittle Raid = loxodromeDestination(
 *    { latitude: 37.77493, longitude: -122.41942 },
 *      268.1, 7621,
 *    ) => { longitude: 152.20187347778597, latitude: 35.502563605922944 } =
 *         { longitude: 152° 12' 6.75" E, latitude: 35° 30' 9.23" N }
 *
 * Dover - Calais = loxodromeDestination(
 *    { latitude: 51.12556, longitude: 1.33806 },
 *      116.64, 40.23,
 *    ) => { longitude: 1.8524241637667456, latitude: 50.96333626077345 } =
 *         { longitude: 1° 51' 8.71" E, latitude: 50° 57' 48.02" N }
 * </pre>
 * @param {gpsCoordinates} loc1 starting location with latitude and longitude.
 * @param {Number} theta bearing angle.
 * @param {Number} d distance from loc1 in kilometers.
 * @param {Number} [R=earthRadius] earth radius.
 * @return {gpsCoordinates} {longitude, latitude} of the destination point.
 * @see {@link https://www.movable-type.co.uk/scripts/latlong.html#destPoint Destination point given distance and bearing from start point}
 * @see {@link https://en.wikipedia.org/wiki/Dead_reckoning Dead reckoning}
 */
function loxodromeDestination(loc1, theta, d, R = earthRadius) {
  theta = toRadian(theta);
  const { longitude: long1, latitude: lat1 } = loc1;
  const rlat1 = toRadian(lat1);

  const angle = coterminalAngle(d / R, false); // angular distance in radians
  const rdlat = angle * Math.cos(theta);
  let lat2 = lat1 + toDegrees(rdlat);

  const dmp = diffMercator(lat1, lat2);

  // E-W course becomes ill-conditioned with 0/0
  const q = !isZero(dmp) ? rdlat / dmp : Math.cos(rlat1);

  const rdlong = (angle * Math.sin(theta)) / q; // in radians
  const long2 = long1 + toDegrees(rdlong);

  // normalize longitude into the standard geographic range of [-180°, 180°]
  // normalize latitude into the standard geographic range of [-90°, 90°]
  return {
    longitude: ((long2 + 540) % 360) - 180,
    latitude: ((lat2 + 450) % 360) - 90,
  };
}

/**
 * <p>Calculate the cartesian coordinates of points on a loxodrome
 * (rhumb line) given a {@link loxodromeDestination starting point},
 * an angle and distance.</p>
 * @param {gpsCoordinates} loc1 starting point.
 * @param {Number} angle bearing angle.
 * @param {Number} dist distance from loc1 in kilometers.
 * @returns {Float32Array} array with cartesian coordinates.
 */
function pointsOnLoxodrome3(loc1, angle, dist) {
  return pointsOnLoxodrome(loc1, loxodromeDestination(loc1, angle, dist));
}

/**
 * <p>Return an array with ns points on an orthodrome (great circle) from loc1
 * to loc2.</p>
 * The shortest path between two points on a sphere is
 * the minor arc of the great circle passing through them, known as the geodesic.
 * However, differently from a rhumb line, it is a curve when projected either
 * onto an Equirectangular or Mercator map.
 * <ul>
 *  <li>P(t) = C + R cos(t) u + R sin(t) v, t ∈ [0,θ]</li>
 *  <li>R = {@link globeRadius}</li>
 *  <li>C = (0, 0, 0)</li>
 * </ul>
 * where u and v are orthonormal vectors on the plane defined by the two points
 * and the center of the sphere.
 * If the two points are antipodal, then there are an infinite
 * number of great circles that pass through them.
 * @param {gpsCoordinates} loc1 first location with latitude and longitude.
 * @param {gpsCoordinates} loc2 second location with latitude and longitude.
 * @param {Number} [ns={@link nsegments}] number of points.
 * @return {Array<Float32Array,Array>} two arrays with cartesian and mercator points.
 * @property {Float32Array} 0 points on the great circle.
 * @property {Float32Array} 1 points in mercator coordinates.
 * @see {@link https://en.wikipedia.org/wiki/Great-circle_navigation Great-circle navigation}
 * @see {@link https://mathworld.wolfram.com/GreatCircle.html Great Circle}
 * @see {@link https://www.transnav.eu/files/A_Novel_Approach_to_Loxodrome_(Rhumb_Line)_Orthodrome_(Great_Circle)_and_Geodesic_Line_in_ECDIS_and_Navigation_in_General,322.pdf A Novel Approach to Loxodrome (Rhumb Line), Orthodrome (Great Circle) and Geodesic Line in ECDIS and Navigation in General}
 * @see {@link https://www.whitman.edu/Documents/Academics/Mathematics/2016/Vezie.pdf A Comparative Analysis of Rhumb Lines and Great Circles}
 * @see {@link https://paulbourke.net/geometry/circlesphere/ Circles and spheres}
 * @see <figure>
 *      <a href="../images/Quito-Jerusalem.png"><img src="../images/Quito-Jerusalem.png" height="256"></a>
 *      <a href="../images/Quito-Jerusalem-map.png"><img src="../images/Quito-Jerusalem-map.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Great Circle (cyan) - Rhumb Line (red)<br> Quito - Jerusalem (12247 km, 73.47°)</figcaption>
 *      </figure>
 * @see <figure>
 *      <a href="../images/NullIsland-VoidIsland, 20015 km, bearing 90°.png"><img src="../images/NullIsland-VoidIsland, 20015 km, bearing 90°.png" height="256"></a>
 *      <a href="../images/NullIsland-VoidIsland-map.png"><img src="../images/NullIsland-VoidIsland-map.png" height="256"></a>
 *      <figcaption style="font-size: 200%">Great Circle (cyan) - Rhumb Line (magenta)<br> Null Island - Void Island (20015 km, 90°)</figcaption>
 *      </figure>
 */
function pointsOnGreatCircle(loc1, loc2, ns = nsegments) {
  const uv1 = gcs2UV(loc1);
  const uv2 = gcs2UV(loc2);
  // pA and pB in the unit sphere in this case
  const pA = spherical2Cartesian(...UV2Spherical(uv1));
  const pB = spherical2Cartesian(...UV2Spherical(uv2));
  const theta = vec3.angle(pA, pB);
  const ds = theta / (ns - 1);
  const arr = new Float32Array(3 * ns);
  const mrr = [];

  const n = vec3.create();
  const p = vec3.create();
  vec3.cross(n, pB, pA);
  // same points?
  if (vec3.length(n) === 0) {
    return [null, null];
  } else {
    vec3.normalize(n, n);
  }
  const u = pA;
  const v = vec3.cross([], u, n);
  vec3.normalize(v, v);

  for (let i = 0, j = 0; i < ns; ++i, j += 3) {
    vec3.add(
      p,
      vec3.scale([], u, Math.cos(i * ds)),
      vec3.scale([], v, Math.sin(i * ds)),
    );

    // uv ∈ [0,1]
    const uv = cartesian2Spherical(p); // map from the globe to the chart
    if (isCylinder()) {
      // map from the chart to the cylinder
      const [r, phi, y] = UV2Cylindrical(uv);
      vec3.set(p, ...cylindrical2Cartesian(r * dr, phi, y));
    } else if (isCone()) {
      // map from the chart to the cone
      const [r, h, phi, y] = UV2Conical(uv);
      vec3.set(p, ...conical2Cartesian(r * dr, h, phi, y));
    } else {
      // scale point p
      // vec3.scale(p, p, globeRadius * dr);
      vec3.set(
        p,
        ...spherical2Cartesian(...UV2Spherical(uv), globeRadius * dr * dr), // higher than loxodrome
      );
      if (mercator) {
        uv.t = spherical2Mercator(uv.s, uv.t).y;
      }
    }

    mrr.push({ x: uv.s, y: uv.t });

    arr.set(p, j);
  }
  return [arr, mrr];
}

/**
 * Return an array with n points on a cylindrical parallel given its
 * {@link https://www.britannica.com/science/latitude latitude}.
 * @param {Number} [latitude=0] distance north or south of the Equator: [-90°,90°].
 * @param {Number} [n={@link nsegments}] number of points.
 * @return {Float32Array} points on the parallel.
 */
function pointsOnCylParallel(latitude = 0, n = nsegments) {
  const ds = (Math.PI * 2) / (n - 1);
  const arr = new Float32Array(3 * n);

  const uv = gcs2UV({ latitude, longitude: 0 });
  const [r, phi, y] = UV2Cylindrical(uv, mercator);

  for (let i = 0, j = 0; i < n; ++i, j += 3) {
    const p = cylindrical2Cartesian(r * dr, i * ds, y);
    arr.set(p, j);
  }
  return arr;
}

/**
 * Return an array with n points on a conical parallel given its
 * {@link https://www.britannica.com/science/latitude latitude}.
 * @param {Number} [latitude=0] distance north or south of the Equator: [-90°,90°].
 * @param {Number} [n={@link nsegments}] number of points.
 * @return {Float32Array} points on the parallel.
 */
function pointsOnConeParallel(latitude = 0, n = nsegments) {
  const ds = (Math.PI * 2) / (n - 1);
  const arr = new Float32Array(3 * n);

  const uv = gcs2UV({ latitude, longitude: 0 });
  const [r, height, phi, y] = UV2Conical(uv, mercator);

  for (let i = 0, j = 0; i < n; ++i, j += 3) {
    const p = conical2Cartesian(r * dr, height, i * ds, y);
    arr.set(p, j);
  }
  return arr;
}

/**
 * Return an array with 2 points on a cylindrical meridian given its
 * {@link https://en.wikipedia.org/wiki/Longitude longitude}.
 * @param {Number} [longitude=0] distance east or west of the prime meridian: [-180°,180°]
 * @return {Float32Array} points on the meridian.
 */
function pointsOnCylMeridian(longitude = 0) {
  const n = 2;
  let j = 0;
  const arr = new Float32Array(3 * n);

  for (const lat of [90, -90]) {
    const uv = gcs2UV({ latitude: lat, longitude });
    const [r, phi, y] = UV2Cylindrical(uv, mercator);
    const p = cylindrical2Cartesian(r * dr, phi, y);
    arr.set(p, j);
    j += 3;
  }

  return arr;
}

/**
 * Return an array with 2 points on a conical meridian given its
 * {@link https://en.wikipedia.org/wiki/Longitude longitude}.
 * @param {Number} [longitude=0] distance east or west of the prime meridian: [-180°,180°]
 * @return {Float32Array} points on the meridian.
 */
function pointsOnConeMeridian(longitude = 0) {
  const n = 2;
  let j = 0;
  const arr = new Float32Array(3 * n);

  for (const lat of [90, -90]) {
    const uv = gcs2UV({ latitude: lat, longitude });
    const [r, height, phi, y] = UV2Conical(uv, mercator);
    const p = conical2Cartesian(r * dr, height, phi, y);
    arr.set(p, j);
    j += 3;
  }

  return arr;
}

/**
 * <p>Load a new parallel and meridian,
 * or a {@link pointsOnGreatCircle great circle} and {@link pointsOnLoxodrome loxodrome},
 * into the GPU corresponding to the given location.</p>
 * In the case that a {@link loxodrome} is selected, the {@link previousLocation previous location}
 * is used as the starting point.
 * @param {String} location a {@link gpsCoordinates city name}.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/bufferSubData bufferSubData() method}
 */
function setPosition(location) {
  let parallelVertices = null;

  if (loxodrome) {
    [parallelVertices, mercatorVertices] = pointsOnGreatCircle(
      previousLocation,
      gpsCoordinates[location],
    );
  } else {
    mercatorVertices = true;
    if (isCylinder()) {
      parallelVertices = pointsOnCylParallel(gpsCoordinates[location].latitude);
    } else if (isCone()) {
      parallelVertices = pointsOnConeParallel(
        gpsCoordinates[location].latitude,
      );
    } else {
      parallelVertices = pointsOnParallel(
        gpsCoordinates[location].latitude,
        globeRadius,
      );
    }
  }

  if (parallelVertices !== null) {
    gl.bindBuffer(gl.ARRAY_BUFFER, parallelBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, parallelVertices);
  }

  let meridianVertices = null;
  const lox = document.getElementById("lox");
  if (loxodrome) {
    meridianVertices = pointsOnLoxodrome(
      previousLocation,
      gpsCoordinates[location],
    );
    const ba = bearingAngle(previousLocation, gpsCoordinates[location]);
    lox.innerHTML = `Loxodrome (${dd2dms(ba).slice(0, -2)})`;
  } else {
    if (isCylinder()) {
      meridianVertices = pointsOnCylMeridian(
        gpsCoordinates[location].longitude,
      );
    } else if (isCone()) {
      meridianVertices = pointsOnConeMeridian(
        gpsCoordinates[location].longitude,
      );
    } else {
      meridianVertices = pointsOnMeridian(
        gpsCoordinates[location].longitude,
        globeRadius,
      );
    }
    lox.innerHTML = "Loxodrome";
  }

  if (meridianVertices !== null) {
    gl.bindBuffer(gl.ARRAY_BUFFER, meridianBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, meridianVertices);
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, null);
}

/**
 * <p>Creates a textured model, sets the {@link setCanvasSize canvas size}
 * and triggers the animation.</p>
 *
 * Basically this function does setup that "should" only have to be done once,<br>
 * while {@link draw draw()} does things that have to be repeated each time the canvas is
 * redrawn.
 * @param {HTMLImageElement} image texture.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL Using textures in WebGL}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/generateMipmap generateMipmap() method}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/texParameter texParameter[fi]() method}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/texImage2D texImage2D() method}
 * @see {@link https://www.khronos.org/webgl/wiki/WebGL_and_OpenGL WebGL and OpenGL Differences}
 * @see {@link https://learnopengl.com/Getting-started/Textures Textures}
 * @see {@link https://artincontext.org/shades-of-teal/ 38 Shades of Teal Color}
 * @see {@link https://www.khronos.org/opengl/wiki/Common_Mistakes Common Mistakes}
 * @see {@link https://www.youtube.com/watch?v=qMCOX3m-R28 What are Mipmaps?}
 */
function startForReal(image) {
  console.log("Started...");

  /**
   * <p>Appends an event listener for events whose type attribute value is keydown.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * @event keydown
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event Element: keydown event}
   */
  window.addEventListener("keydown", (event) => {
    if (
      ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(
        event.code,
      ) > -1
    ) {
      event.preventDefault();
    } else if (meta(event) && (event.key === "=" || event.key === "-")) {
      zoomPressed = true;
    } else if (event.key === "Control") {
      controlPressed = true;
    } else if (event.key === "Alt") {
      altPressed = true;
    }
    // locations are meaninful only for maps
    if (isMap || !["ArrowRight", "ArrowLeft", "KeyG"].includes(event.code))
      handleKeyPress(event);
  });

  /**
   * In Firefox (even in macOS), Opera and Chrome,
   * 'meta key + scroll mousewheel' also zooms in and out
   * @event wheel
   */
  window.addEventListener("wheel", function (event) {
    if (meta(event) && (event.deltaY < 0 || event.deltaY > 0)) {
      zoomPressed = true;
    }
  });

  /**
   * <p>Appends an event listener for events whose type attribute value is keyup.<br>
   * The {@link handleKeyPress callback} argument sets the callback that will be invoked when
   * the event is dispatched.</p>
   *
   * Sets {@link controlPressed}, {@link altPressed}, and {@link zoomPressed} to false
   *
   * @event keyup
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/keyup_event Element: keyup event}
   */
  window.addEventListener("keyup", (event) => {
    controlPressed = false;
    altPressed = false;
    zoomPressed = false;
  });

  /**
   * <p>The resize event fires when the document view (window) has been resized.</p>
   * <p>The {@link handleWindowResize callback} argument sets the callback
   * that will be invoked when the event is dispatched.</p>
   * @event resize
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/resize_event Window: resize event}
   */
  window.addEventListener("resize", (event) => {
    displayVersions();
    if (!isIOS && !zoomPressed) {
      handleWindowResize();
      canvastip.style.display = "none";
    }
  });

  /**
   * <p>The resize event of the VisualViewport interface is fired when the
   * visual viewport is resized. This allows you to position elements relative
   * to the visual viewport as it is zoomed,
   * which would normally be anchored to the layout viewport.</p>
   * <p>The {@link displayVersions callback} argument sets the callback
   * that will be invoked when the event is dispatched.</p>
   * @event viewportResize
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport VisualViewport}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport/resize_event VisualViewport: resize event}
   */
  window.visualViewport.addEventListener("resize", () => {
    displayVersions();
  });

  /**
   * <p>Each time the orientation of the screen changes,
   * the change event of the ScreenOrientation interface is triggered.</p>
   * <p>The {@link handleWindowResize callback} argument sets the callback
   * that will be invoked when the event is dispatched.</p>
   * In landscape mode the browser toolbar and tabs reduce the viewport considerably.
   * @event screenOrientationChange
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/CSS_Object_Model/Managing_screen_orientation Managing screen orientation}
   */
  // Check if the modern API exists and has a type
  if (screen.orientation && screen.orientation.type && !isIOS) {
    screen.orientation.addEventListener("change", (event) => {
      displayVersions();
      handleWindowResize();
      canvastip.style.display = "none";
      handleKeyPress(createEvent("j"));
    });
  } else {
    /**
     * <p>The orientationchange event is fired when the orientation
     * of the device has changed.</p>
     *
     * This event is not cancelable and does not bubble.
     *
     * <p>The orientationchange event fires immediately,
     * causing a race condition where the browser's innerWidth and innerHeight
     * values haven't updated to the new screen dimensions.
     * Implementing a delay gives the device viewport time to stabilize.</p>
     * @event orientationchange
     * @deprecated Listen for the change event of the ScreenOrientation interface instead.
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/orientationchange_event Window: orientationchange event}
     */
    window.addEventListener("orientationchange", (event) => {
      // delay execution to allow screen dimensions to update
      setTimeout(function () {
        displayVersions();
        handleWindowResize();
        if (mobile || isSafari) {
          setRangeTicks2(cities.timeline);
        }
        canvastip.style.display = "none";
        handleKeyPress(createEvent("j"));
      }, 200); // 200ms delay is a safe industry standard
    });
  }

  setCanvasSize();

  gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true });
  if (!gl) {
    console.log("Failed to get the rendering context for WebGL2");
    gl = canvas.getContext("webgl");
    if (!gl) {
      console.log("Failed to get the rendering context for WebGL");
      return;
    }
  }

  /**
   * Set {@link canvas} dimensions.
   * @global
   */
  function setCanvasSize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  }

  /**
   * <p>Fires when the document view (window) has been resized.</p>
   * Also resizes the canvas and viewport taking into account its {@link aspect} ratio.
   * @param {Boolean} [d=true] whether to {@link draw redraw} the scene.
   * @callback handleWindowResize
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/resize_event Window: resize event}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/innerWidth Window: innerWidth property}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/clientWidth Element: clientWidth property}
   */
  function handleWindowResize(d = true) {
    // const r = document.documentElement;
    const r = document.querySelector(":root");
    const m = +getComputedStyle(r)
      .getPropertyValue("--mleft")
      .replace("px", "")
      .trim();

    let w = window.innerWidth - m;
    let h = window.innerHeight;

    if (isIOS || aspect * h > w) {
      // portrait
      h = (w / aspect).toFixed(0);
    } else {
      // landscape
      w = (h * aspect).toFixed(0);
    }

    canvas.width = w;
    canvas.height = h;
    r.style.setProperty("--canvasw", `${w}px`);
    r.style.setProperty("--canvash", `${h}px`);
    if (d) {
      gl.viewport(0, 0, w, h);
      draw();
    }
  }

  // load and compile the shader pair, using utility from the teal book
  let vshaderSource = document.getElementById("vertexColorShader").textContent;
  let fshaderSource = document.getElementById(
    "fragmentColorShader",
  ).textContent;
  if (!initShaders(gl, vshaderSource, fshaderSource)) {
    console.log("Failed to initialize shaders.");
    return;
  }
  colorShader = gl.program;
  gl.useProgram(null);

  // load and compile the shader pair, using utility from the teal book
  vshaderSource = document.getElementById("vertexLightingShader").textContent;
  fshaderSource = document.getElementById("fragmentLightingShader").textContent;
  if (!initShaders(gl, vshaderSource, fshaderSource)) {
    console.log("Failed to initialize shaders.");
    return;
  }
  lightingShader = gl.program;
  gl.useProgram(null);

  // buffer for vertex positions for triangles
  vertexBuffer = gl.createBuffer();
  indexBuffer = gl.createBuffer();
  if (!vertexBuffer) {
    console.log("Failed to create the buffer object");
    return null;
  }

  // buffer for vertex normals
  vertexNormalBuffer = gl.createBuffer();
  if (!vertexNormalBuffer) {
    console.log("Failed to create the buffer object");
    return null;
  }

  // buffer for texture coords
  texCoordBuffer = gl.createBuffer();
  if (!texCoordBuffer) {
    console.log("Failed to create the buffer object");
    return null;
  }

  // axes
  axisBuffer = gl.createBuffer();
  normalBuffer = gl.createBuffer();
  lineBuffer = gl.createBuffer();
  parallelBuffer = gl.createBuffer();
  meridianBuffer = gl.createBuffer();
  locationsBuffer = gl.createBuffer();
  colorBuffer = gl.createBuffer();
  if (!axisBuffer) {
    console.log("Failed to create the buffer object");
    return;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, axisBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, axisVertices, gl.STATIC_DRAW);

  // buffer for axis colors
  axisColorBuffer = gl.createBuffer();
  if (!axisColorBuffer) {
    console.log("Failed to create the buffer object");
    return;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, axisColorBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, axisColors, gl.STATIC_DRAW);

  const parallelVertices = pointsOnParallel(
    gpsCoordinates[currentLocation].latitude,
    globeRadius,
  );
  gl.bindBuffer(gl.ARRAY_BUFFER, parallelBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, parallelVertices, gl.STATIC_DRAW);

  const [locationsVertices, locationsColors] = pointsOnAllLocations();
  gl.bindBuffer(gl.ARRAY_BUFFER, locationsBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, locationsVertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, locationsColors, gl.STATIC_DRAW);

  const meridianVertices = pointsOnMeridian(
    gpsCoordinates[currentLocation].longitude,
    globeRadius,
  );
  gl.bindBuffer(gl.ARRAY_BUFFER, meridianBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, meridianVertices, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, null);

  // ask the GPU to create a texture object
  textureHandle = gl.createTexture();

  // choose a texture unit to use during setup, defaults to zero
  // (can use a different one when drawing)
  // max value is MAX_COMBINED_TEXTURE_IMAGE_UNITS
  gl.activeTexture(gl.TEXTURE0);

  // specify a teal like fill color for clearing the framebuffer
  gl.clearColor(0.0, 0.4, 0.4, 1.0);

  gl.enable(gl.DEPTH_TEST);
  if (culling) gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
  // normals pointing outward
  gl.frontFace(gl.CCW);

  // add some thickness
  // https://alteredqualia.com/tmp/webgl-linewidth-test/
  gl.lineWidth(3);
  console.log(
    `line width range: ${gl.getParameter(gl.ALIASED_LINE_WIDTH_RANGE)}`,
  );

  rotator = new SimpleRotator(canvas, animate);
  rotator.setViewMatrix(modelMatrix);
  rotator.setViewDistance(0);

  labelForLocation(currentLocation, unit);
  selectModel();
  addListeners();
  if (isIOS) {
    handleWindowResize();
  }
  newTexture(image);

  cities.current = getCitiesSelector();

  document.getElementById("doc").innerHTML +=
    `(Earth radius = <span style="color:#FF0000">
      ${fmtkm.format(earthRadius)}</span>)`;

  // Phong highlight position: (0,0,1) = {-90,0} in GCS
  const coordinates = gcs2Screen({ longitude: -90, latitude: 0 }, false);
  phongHighlight.push(...coordinates.screen);

  setRangeTicks(cities.timeline);
  if (mobile || isSafari) {
    setRangeTicks2(cities.timeline);
  }
  handleKeyPress(createEvent("X"));
  displayVersions();

  // start drawing!
  animate();
}

/**
 * Return an array with points on {@link gpsCoordinates} of the selected country.
 * @return {Array<Float32Array,Float32Array>} locations points and colors.
 * @property {Float32Array} 0 locations coordinate array.
 * @property {Float32Array} 1 locations color array.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/set TypedArray.prototype.set()}
 */
function pointsOnLocations() {
  cities.country = [];

  let cl = nextLocation(1, 0, country);
  if (cl > 0) {
    // have we found at least one city?
    const initialLocation = cl;
    do {
      cities.country.push(cities.current[cl]);
      cl = nextLocation(1, cl, country);
    } while (cl !== initialLocation);
  }

  return pointsOnAllLocations(cities.country);
}

/**
 * <p>Load new points on the GPU corresponding to the selected country.</p>
 * Then, triggers the animation to update the canvas.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/bufferSubData bufferSubData() method}
 */
function displayLocations() {
  const [locationsVertices, locationsColors] = pointsOnLocations();
  gl.bindBuffer(gl.ARRAY_BUFFER, locationsBuffer);
  gl.bufferSubData(gl.ARRAY_BUFFER, 0, locationsVertices);
  gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, locationsColors, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  draw();
}

/**
 * Return an array with points on all {@link gpsCoordinates} of the given locations.
 * @param {Array<String>} [loc={@link cities.current}] locations array.
 * @return {Array<Float32Array>} locations points and colors.
 * @property {Float32Array} 0 locations coordinate array.
 * @property {Float32Array} 1 locations color array.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/set TypedArray.prototype.set()}
 */
function pointsOnAllLocations(loc = cities.current) {
  const n = loc.length;
  const arr = new Float32Array(3 * n);
  const crr = new Float32Array(3 * n);

  let p;
  for (let i = 0, j = 0; i < n; ++i, j += 3) {
    const gcs = gpsCoordinates[loc[i]];
    const uv = gcs2UV(gcs);
    if (isCylinder()) {
      p = cylindrical2Cartesian(...UV2Cylindrical(uv, mercator));
    } else if (isCone()) {
      p = conical2Cartesian(...UV2Conical(uv, mercator));
    } else {
      p = spherical2Cartesian(...UV2Spherical(uv), globeRadius);
    }

    arr.set(p, j);

    if (loc[i] === "Unknown") {
      crr.set(colorTable.unknown, j);
    } else if (["Null Island", "Void Island"].includes(loc[i])) {
      crr.set(colorTable.null, j);
    } else {
      // red for AD (1,0,0) and yellow for BC (1,1,0)
      const BC = gcs.remarkable.at(-1).includes("BC");
      crr.set(BC ? colorTable.poiBC : colorTable.poiAD, j);
    }
  }
  return [arr, crr];
}

/**
 * <p>A closure holding the type of the model.</p>
 * {@link https://vcg.isti.cnr.it/Publications/2012/Tar12/jgt_tarini.pdf Tarini's}
 * method does not work for objects like polyhedra.<br>
 * It was meant for objects whose texture coordinates were set by using
 * {@link https://docs.blender.org/manual/en/2.79/editors/uv_image/uv/editing/unwrapping/mapping_types.html cylindrical or spherical uv-mappings}.<br>
 * For instance, a cube's face texture coordinates span from 0 to 1.
 * <p>Therefore, we only use it for subdivision spheres.</p>
 * @return {UVfix}
 * @function
 * @see {@link https://gamedev.stackexchange.com/questions/130888/what-are-screen-space-derivatives-and-when-would-i-use-them What are screen space derivatives}
 * @see <a href="../images/rasterized_triangle.png"><img src="../images/rasterized_triangle.png" width="512"></a>
 */
const setUVfix = (() => {
  let subdivisionModel = false;

  /**
   * Callback to decide whether to fix UV coordinates, based on
   * the model type (subdivision or not), and if it is a textured
   * model or not.
   * @param {Boolean} subModel
   *   true: subdivision model, <br>
   *   false: normal model, <br>
   *   undefined: not known. Use the type saved in the closure.
   * @callback UVfix
   */
  return (subModel) => {
    gl.useProgram(lightingShader);
    const u_fix = gl.getUniformLocation(lightingShader, "u_fix");
    const texCoordIndex = gl.getAttribLocation(lightingShader, "a_TexCoord");

    if (texCoordIndex < 0) {
      // no texture
      gl.uniform1i(u_fix, fixuv);
    } else if (subModel == undefined) {
      if (subdivisionModel) {
        gl.uniform1i(u_fix, fixuv && numSubdivisions > 0);
      } else {
        gl.uniform1i(u_fix, false);
      }
    } else if (subModel) {
      subdivisionModel = true;
      gl.uniform1i(u_fix, fixuv && numSubdivisions > 0);
    } else {
      subdivisionModel = false;
      gl.uniform1i(u_fix, false);
    }
    gl.useProgram(null);
  };
})();

/**
 * <p>Creates a new texture from an image.</p>
 * Uses the {@link lightingShader}.
 * @param {HTMLImageElement} image texture.
 * @see {@link https://webglfundamentals.org/webgl/lessons/webgl-3d-textures.html WebGL Textures}
 * @see {@link https://jameshfisher.com/2020/10/22/why-is-my-webgl-texture-upside-down/ Why is my WebGL texture upside-down?}
 * @see {@link https://registry.khronos.org/webgl/specs/latest/2.0/#4.1.3 Non-Power-of-Two Texture Access}
 * @see {@link https://www.youtube.com/watch?v=qMCOX3m-R28 What are Mipmaps?}
 */
function newTexture(image) {
  gl.useProgram(lightingShader);
  const imgSize = document.getElementById("size");
  imgSize.innerHTML = `${imageFilename[textureCnt].split("/").pop()}`;
  const textimg = element.textimg;
  textimg.src = image.src;
  textimg.onload = () => {
    const canvasimg = element.canvasimg;
    canvasimg.width = textimg.width;
    canvasimg.height = textimg.height;
    textimg.title = isMap
      ? mercator
        ? "Mercator"
        : "Equirectangular"
      : "Texture";
    displayVersions();
    if (selector.paused) {
      drawLinesOnImage();
      if (selector.locations && isMap) drawLocationsOnImage();
    }
  };
  document.getElementById("figc").textContent =
    `(${image.width} x ${image.height})`;
  element.textures.selectedIndex = String(textureCnt);
  setPosition(currentLocation);

  // bind the texture
  gl.bindTexture(gl.TEXTURE_2D, textureHandle);

  /*
   * (0,0) in the image coordinate system is the top left corner,
   * and the (0,0) in the texture coordinate system is bottom left.
   * Therefore, load the image bytes to the currently bound texture,
   * flipping the vertical.
   */
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

  if (
    typeof WebGL2RenderingContext !== "undefined" ||
    (isPowerOf2(image.width) && isPowerOf2(image.height))
  ) {
    setUVfix();

    // texture parameters are stored with the texture
    gl.generateMipmap(gl.TEXTURE_2D);
    // texture magnification filter - default is gl.LINEAR (blurred)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    // reset defaults

    // texture minification filter
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );

    // wrapping function for texture coordinate s
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);

    // wrapping function for texture coordinate t
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  } else {
    // NPOT
    setUVfix();

    // texture minification filter
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR, // default is gl.NEAREST_MIPMAP_LINEAR
    );

    // wrapping function for texture coordinate s (default is gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);

    // wrapping function for texture coordinate t (default is gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  }
  gl.useProgram(null);
}

/**
 * Returns a vector perpendicular to the meridian at the given longitude.
 * The meridian is the line of longitude at the given longitude,
 * which is the angle from the prime meridian (0° longitude).
 * The perpendicular vector is in the xz-plane, with y = 0.
 *
 * @param {Number} longitude meridian longitude.
 * @returns {vec3} vector perpendicular to the meridian at the given longitude.
 */
function meridianPerpVec(longitude) {
  const [x, y, z] = spherical2Cartesian(
    toRadian(longitude),
    Math.PI / 2,
    globeRadius,
  );
  return [z, 0, -x];
}

/**
 * <p>Returns a rotation matrix around the vector perpendicular to the
 * given meridian, by the given increment.</p>
 * Ensure longitude is in [0,180) range,
 * so that the perpendicular vector does not change direction
 * if longitude is in the western hemisphere.
 * @param {mat4} out the receiving matrix.
 * @param {GCS} meridian given meridian.
 * @param {Number} increment angle (in radians) to rotate around.
 * @returns {mat4} out.
 */
function meridianMatrix(out, meridian, increment) {
  let longitude = meridian?.longitude || 0;
  if (longitude < 0) {
    longitude += 180;
  }
  const perp = meridianPerpVec(longitude);
  mat4.fromRotation(out, increment, perp);
  return out;
}

/**
 * <p>Define an {@link frame animation} loop.</p>
 * Step 0.5° ⇒ 60 fps = 30°/s ⇒ 360° in 12s
 * @see {@link https://dominicplein.medium.com/extrinsic-intrinsic-rotation-do-i-multiply-from-right-or-left-357c38c1abfd Extrinsic & intrinsic rotation}
 */
const animate = (() => {
  /**
   * Increase the rotation by some amount,
   * irrespective of the axis chosen.
   * @type {Number}
   */
  const increment = toRadian(0.5);

  /**
   * An unsigned long integer value, the request ID,
   * that uniquely identifies the entry in the callback list.
   * You should not make any assumptions about its value.
   * You can pass this value to window.cancelAnimationFrame()
   * to cancel the refresh callback request.
   * @type {Number}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame Window: requestAnimationFrame() method}
   */
  let requestID = 0;

  /**
   * <p>Rotation matrix for the three axes. </p>
   * The rotation matrices are created at compile (loading) time, so that
   * they can be reused in each frame without recalculating them.
   * The rotation matrices are used to rotate the model
   * around the x, y, or z-axis, depending on the axis chosen.
   * The rotation is done by multiplying the model matrix with the
   * rotation matrix, either on the left (extrinsic rotation) or
   * on the right (intrinsic rotation).
   * @type {Object}
   * @global
   * @property {mat4} x rotation matrix around the x-axis.
   * @property {mat4} y rotation matrix around the y-axis.
   * @property {mat4} z rotation matrix around the z-axis.
   */
  const rotMatrix = {
    x: mat4.fromXRotation([], increment),
    y: mat4.fromYRotation([], increment),
    z: mat4.fromZRotation([], increment),
  };

  /**
   * Callback to keep drawing frames.
   * @callback frame
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame Window: requestAnimationFrame() method}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Window/cancelAnimationFrame Window: cancelAnimationFrame() method}
   */
  return () => {
    draw();
    if (requestID != 0) {
      cancelAnimationFrame(requestID);
      requestID = 0;
    }
    if (!selector.paused) {
      if (!isTouchDevice()) {
        updateCurrentMeridian(cursorPosition.x, cursorPosition.y, false);
      } else {
        // on touch devices, use the phong highlight position
        updateCurrentMeridian(...phongHighlight, false);
      }

      const rotationMatrix =
        axis === "q"
          ? meridianMatrix([], currentMeridian, increment)
          : rotMatrix[axis];

      if (selector.intrinsic) {
        // intrinsic rotation - multiply on the right
        mat4.multiply(modelMatrix, modelMatrix, rotationMatrix);
      } else {
        // extrinsic rotation - multiply on the left
        mat4.multiply(modelMatrix, rotationMatrix, modelMatrix);
      }
      rotator.setViewMatrix(modelMatrix);
      // request that the browser calls animate() again "as soon as it can"
      requestID = requestAnimationFrame(animate);
    } else {
      modelMatrix = rotator.getViewMatrix();
    }
  };
})();
