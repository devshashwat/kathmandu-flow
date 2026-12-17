# Landmark geometry

The street view uses original, simplified 3D models. The geometry shares the street scene's vertex colours and draw calls. Buildings at each model's centre are suppressed to avoid duplicates. At greater distances the renderer drops fine details such as prayer flags, window panels, struts and individual roof ridges. No photographs, textures, Google tiles or third-party models are redistributed.

## Locations

Footprint centres, bearings and approximate spans are derived from the project's Geofabrik Nepal extract, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. See [Data sources](DATA_SOURCES.md) for provenance and licensing. These are the OSM way identifiers used to locate each site.

| Site                                                           | OSM ways                                    |
| -------------------------------------------------------------- | ------------------------------------------- |
| Boudhanath and its outer walkway                               | 56688295, 56688296                          |
| Swayambhunath, Pratappur and Anantapur shikharas, Hariti Ajima | 201223707, 115376623, 255752871, 257581957  |
| Pashupatinath                                                  | 913170315                                   |
| Rebuilt Dharahara at Sundhara                                  | 1414016053, 1413193271                      |
| Maju Dega, Kasthamandap, Taleju                                | 183562980, 183558418, 1414600808            |
| Jagan Nath, Gopinath, Narayan, Trailokya Mohan                 | 169429518, 169429514, 111984927, 1414593331 |

## Visual references

These photographs informed the model shapes and palettes. Their source pages credit the photographers and give individual reuse terms.

- Boudhanath [terraces and dome](https://commons.wikimedia.org/wiki/File:Boudhanath_Stupa_%E2%80%93_A_Sacred_Buddhist_Monument_of_Kathmandu%2C_Nepal.jpg) and [spire](https://commons.wikimedia.org/wiki/File:Boudha_Stupa_IMG_7804_2018_36.jpg)
- Swayambhunath [courtyard](https://commons.wikimedia.org/wiki/File:Swayambhunath_2018.jpg) and [eyes](https://commons.wikimedia.org/wiki/File:Eye_of_Swoyambunath.jpg)
- [Pashupatinath and gilded roofs](https://commons.wikimedia.org/wiki/File:Pashupatinath_Temple-2020.jpg)
- Dharahara [viewing gallery](https://commons.wikimedia.org/wiki/File:DHARAHARA_TOWER.jpg) and [skyline](https://commons.wikimedia.org/wiki/File:Dharahara_with_Mountain_Range.jpg)
- Kathmandu Durbar Square [Maju Dega](https://commons.wikimedia.org/wiki/File:Kathmandu_Durbar_Square%2C_Maju_Dega_2%2C_Nepal.jpg), [temples](https://commons.wikimedia.org/wiki/File:Kathmandu-Durbar_Square-06-Mahavishnu-Kuh-Vishnu-Pratapamalla-Jagannath-2007-gje.jpg) and [palace eaves](https://commons.wikimedia.org/wiki/File:Basantapurpalace.JPG)

Heights, materials and decorative details are visual estimates. The smaller temples reuse a parametric Newar pagoda design. The models do not establish a structure's current condition, exact dimensions or pedestrian access.

## Durbar Square in Kathmandu Quest

The square uses OpenStreetMap ways 247501389 (Gaddi Baithak), 183563646 (Taleju Bell), 185882281 (Shiva Parvati), 1028854863 (white shrine beside Maju Dega), 169429525 (Kageshwor), 196809346, 196809462 and 908861401. The palace, courtyard, bell and shrines are approximate reconstructions. Visual references include [Gaddi Baithak](https://commons.wikimedia.org/wiki/File:Gaddi_Baithak_after_restoration.jpg), [Basantapur Palace](https://commons.wikimedia.org/wiki/File:Basantapurpalace.JPG) [Shiva Parvati](https://en.wikipedia.org/wiki/Shiva_Parvati_Temple) and [Maju Dega](https://commons.wikimedia.org/wiki/File:Maju_Dega_2012.JPG). No reference photos are bundled.

## Delivery ride in Kathmandu and Lalitpur

The following models use the December 7, 2026 Nepal extract in the [data registry](DATA_SOURCES.md). The coordinates in [landmarks.ts](../src/street/landmarks.ts) are longitude and latitude in degrees, with approximate building clearance in metres. On December 17, 2026 we used the Python osmium reader to inspect the named OSM nodes and compute the centre of the bounding box of each selected way. Dimensions, bearings, elevations and sculptural details are estimates. The building meshes are original procedural drawings. The visual references below were inspected for proportions, colour and style.

| Model                                                        | OSM identifiers                                               | Reference                                                                                                                                                                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Narayanhiti Palace and Dakchin Dhoka                         | way 169444000, node 1806053914                                | [South elevation](https://commons.wikimedia.org/wiki/File:Narayanhiti_Palace_Museum,_crop.jpg) with the column of glass, shallow pavilion roofs, stepped wings and tall east tower                             |
| Shahid Gate                                                  | way 193705373                                                 | [Arch and memorial busts](<https://commons.wikimedia.org/wiki/File:Arch_and_Dharahara_tower_(2971502239).jpg>)                                                                                                 |
| Kathesimbhu Stupa and Asan Annapurna                         | nodes 3377725834 and 3569849497                               | Scaled dome, flags and three-tier shrine from the local temple models                                                                                                                                          |
| Krishna Mandir                                               | way 120443307                                                 | [Stone arcades and spire](https://commons.wikimedia.org/wiki/File:Lalitpur_Patan_Durbar_Square_2023_02.jpg)                                                                                                    |
| Patan Museum frontage, Garuda and Yog Narendra Malla columns | nodes 1904110313, 2097740384 and 2097740385                   | [Square and columns](https://commons.wikimedia.org/wiki/File:Temples_at_Patan_Durbar_square.jpg)                                                                                                               |
| Bhimsen, Vishwanath, Hari Shankar, Bhaidega and Taleju       | ways 326472980, 328903213, 120443315, 330216628 and 120443289 | [Temple tiers and terraces](https://commons.wikimedia.org/wiki/File:Lalitpur_Durbar_Square_Temple_2023.jpg)                                                                                                    |
| Kumbeshwar and Golden Temple                                 | nodes 1759661519 and 9942585118                               | [Five roofs](<https://commons.wikimedia.org/wiki/File:A_morning_at_Kumbeshwar_Temple,_Patan_(January_2023)_-_IMG_09.jpg>) and [gilded trim](https://commons.wikimedia.org/wiki/File:Golden_Temple,_Patan1.jpg) |

## Street scenes and close views

- The stupa models include wheel bays based on [Boudhanath prayer wheels](https://commons.wikimedia.org/wiki/File:Prayer_wheels_Boudnath,_1974.JPG). Materials and repetition are illustrative.
- [A walk through Thamel](https://commons.wikimedia.org/wiki/File:A_walk_through_Thamel.jpg), [Thamel streets](<https://commons.wikimedia.org/wiki/File:Thamel_streets_-_Kathmandu,_Nepal_-_panoramio_(1).jpg>), [fabric displays](<https://commons.wikimedia.org/wiki/File:Display_of_Fabrics_-_Thamel_District_-_Kathmandu_-_Nepal_(13422168635).jpg>) and [Thamel at night](<https://commons.wikimedia.org/wiki/File:Thamel_at_Night_-_Kathmandu,_Nepal_(1).jpg>) informed cloth banners, textile displays, overhead lights, signs and street proportions.
- The game estimates a single 4.25 m lane on parts of Narsingh Chowk, Thabahi Sadak, Thahity Jyatha Marg and Chaksibari Marg, and 5.4 m on J.P. School Road. Where a building outline overlaps a shared lane in Thamel, the 3D model sets its frontage back. The route graph keeps its original coordinates and travel directions. Puddles, repairs, cracks and drains are visual details placed for play.
- The [Sajha bus](https://commons.wikimedia.org/wiki/File:Sajha_Yatayat.jpg), [Safa tempo](https://commons.wikimedia.org/wiki/File:Safa_Tempo,_Kathmandu,_Nepal.JPG) and [Kathmandu taxi](https://commons.wikimedia.org/wiki/File:Kathmandu_taxi.jpg) informed the hand-built vehicle models. Vehicle plates, route signs and liveries are illustrative.

## Pashupatinath and the Bagmati

The sanctuary follows the centre and rotation of way 913170315. Other footprint references include 913170307–913170313, Bhairav 913170316, Mukti Mandal 913217411 and 913217412, and 913217416. The east bank row uses eleven measured centres from 1032548353–1032548363. The river follows 751466758, with two ghat crossings from 37707651 and 112664331. The bridge arches, stepped embankments, courtyard walls and gates are estimates. Playable paths through this model do not indicate public access in real life.

The [temple](https://commons.wikimedia.org/wiki/File:Pashupatinath_Temple-2020.jpg) and [river panorama](https://commons.wikimedia.org/wiki/File:The_Pashupatinath_Temple_27.jpg) informed the swept gilded roof tiers, silver doors, Nandi, and the white galleries above the river. See also the [stone shivalayas](<https://commons.wikimedia.org/wiki/File:Shivalaya_Pashupatinath_Kathmandu_Nepal_Rajesh_Dhungana_(5).jpg>) and [ghat bridge](<https://commons.wikimedia.org/wiki/File:Pashupatinath_(17804565536).jpg>).
