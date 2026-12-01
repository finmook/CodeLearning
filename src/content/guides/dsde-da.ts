import { L, type Lesson } from "../types";

const DA = L("Data Analyst", "Data Analyst");

/** Data Analyst section: visualization, network analysis, spatial analysis. */
export const daLessons: Lesson[] = [
  {
    section: DA,
    title: L("Data visualization", "Data visualization"),
    blocks: [
      { p: L(
        "**Data visualization** turns data into visual form so people can see patterns, relationships and insights, and use them to understand, communicate and decide. It's old: Huygens plotted survival by age in 1669, Halley mapped trade winds in 1686, and John Snow's 1855 map of cholera deaths around a Broad Street water pump showed where an outbreak came from.",
        "**Data visualization** เปลี่ยนข้อมูลเป็นภาพเพื่อให้คนเห็นรูปแบบ ความสัมพันธ์ และ insight แล้วนำไปใช้เข้าใจ สื่อสาร และตัดสินใจ มันมีมานานแล้ว: Huygens พล็อตอัตราการรอดตามอายุในปี 1669, Halley ทำแผนที่ลมค้าขายในปี 1686 และแผนที่ผู้เสียชีวิตจากอหิวาต์รอบปั๊มน้ำบนถนน Broad Street ของ John Snow ในปี 1855 ชี้แหล่งที่มาของการระบาด",
      )},
      { code: `Main types                  shows                                      example
relational graphics         quantitative relationships between variables scatter plot
time series                 change over time, repeating patterns         line chart
spatial data map            data tied to geographic location             choropleth, heat map
network graph               relationships between members of a set       social network

Tools
dashboards        Power BI, Tableau, Looker Studio, Grafana (monitoring)
software          ArcGIS, QGIS (maps) · Gephi (networks)
Python libraries  matplotlib, seaborn, plotly · folium (maps) · networkx, pyvis
apps              Streamlit, Dash`, lang: "text" },
      { h: L("Marks and visual variables", "Mark และ visual variable") },
      { p: L(
        "Every chart is built from **marks** (geometric primitives: points, lines, areas) whose appearance is set by **visual variables** (channels): position, length, angle, area, colour hue, colour lightness, shape. **Visual encoding** maps each data attribute to a channel. A scatter plot encodes two numbers as x and y position and a category as colour.",
        "ทุกกราฟสร้างจาก **mark** (รูปทรงพื้นฐาน: จุด เส้น พื้นที่) ซึ่งลักษณะถูกกำหนดด้วย **visual variable** (channel): ตำแหน่ง ความยาว มุม พื้นที่ สี ความสว่างของสี รูปร่าง **visual encoding** คือการจับคู่ attribute ของข้อมูลกับ channel เช่น scatter plot แทนตัวเลขสองตัวด้วยตำแหน่ง x และ y และแทน category ด้วยสี",
      )},
      { code: `How accurately people read each channel (for quantities, best first)
  1. position on a common scale     bar chart, dot plot, scatter
  2. position on unaligned scales   small multiples
  3. length                         bars not starting at a shared baseline
  4. angle / slope                  pie chart, line slopes
  5. area                           bubbles, treemaps
  6. colour lightness / saturation  heat maps
For categories, use hue and shape (they show "different", not "more").

So a bar chart beats a pie chart for comparing values: comparing bar lengths
on a shared baseline is far easier than comparing pie angles.`, lang: "text" },
      { h: L("Choosing the right chart", "เลือกกราฟให้ถูก") },
      { list: [
        L("**Compare categories:** bar chart (sorted), dot plot.", "**เทียบ category:** bar chart (เรียงลำดับ), dot plot"),
        L("**Distribution of one variable:** histogram, box plot, density. Try several **bin sizes**: different bins can tell different stories.", "**การกระจายของตัวแปรเดียว:** histogram, box plot, density ลองหลาย **ขนาด bin** เพราะ bin ต่างกันอาจเล่าเรื่องต่างกัน"),
        L("**Relationship between two numbers:** scatter plot; look for trends, clusters and outliers.", "**ความสัมพันธ์ของตัวเลขสองตัว:** scatter plot มองหาแนวโน้ม กลุ่ม และ outlier"),
        L("**Change over time:** line chart.", "**การเปลี่ยนแปลงตามเวลา:** line chart"),
        L("**Part of a whole:** stacked bar, or a pie only with a few slices.", "**ส่วนหนึ่งของทั้งหมด:** stacked bar หรือ pie เมื่อมีไม่กี่ชิ้นเท่านั้น"),
        L("**Many KPIs at once:** a dashboard (COVID-19 trackers, traffic-congestion dashboards).", "**KPI หลายตัวพร้อมกัน:** dashboard (ตัวติดตาม COVID-19, dashboard ความหนาแน่นจราจร)"),
      ]},
      { code: `import seaborn as sns, matplotlib.pyplot as plt
df = sns.load_dataset("tips")
fig, ax = plt.subplots(1, 3, figsize=(14, 4))
sns.histplot(df, x="total_bill", bins=20, ax=ax[0])               # distribution
sns.scatterplot(df, x="total_bill", y="tip", hue="time", ax=ax[1])  # relationship
sns.barplot(df, x="day", y="tip", ax=ax[2])                        # comparison
plt.tight_layout(); plt.show()`, lang: "py" },
      { tip: L(
        "Visualization isn't only the final slide. Use it during exploratory analysis to find outliers, skew and clusters, then design a clean chart that tells one story for the audience (as Hans Rosling did with Gapminder).",
        "visualization ไม่ได้มีไว้แค่สไลด์สุดท้าย ใช้มันระหว่างการสำรวจข้อมูลเพื่อหา outlier ความเบ้ และกลุ่ม แล้วค่อยออกแบบกราฟที่สะอาดและเล่าเรื่องเดียวให้ผู้ชม (อย่างที่ Hans Rosling ทำกับ Gapminder)",
      )},
      { summary: [
        L("Four main types: relational, time series, spatial, network.", "สี่ประเภทหลัก: relational, time series, spatial, network"),
        L("Marks + visual variables = visual encoding.", "mark + visual variable = visual encoding"),
        L("Position > length > angle > area > colour for quantities; bar beats pie.", "สำหรับปริมาณ: ตำแหน่ง > ความยาว > มุม > พื้นที่ > สี และ bar ดีกว่า pie"),
        L("Pick the chart by the question: compare, distribute, relate, change, compose.", "เลือกกราฟตามคำถาม: เปรียบเทียบ, การกระจาย, ความสัมพันธ์, การเปลี่ยนแปลง, องค์ประกอบ"),
      ]},
    ],
  },
  {
    section: DA,
    title: L("Network analysis and visualization", "Network analysis และ visualization"),
    blocks: [
      { p: L(
        "A **network** (graph) represents relationships: **nodes** are entities and **edges** are relationships. Examples: contacts (calls, email), social networks (friend, follow, retweet), references (citations, hyperlinks), co-authorship, ingredients used together in recipes, routers on the Internet, flights between airports. Euler's 1736 *Seven Bridges of Königsberg* problem started graph theory.",
        "**network** (graph) แทนความสัมพันธ์: **node** คือสิ่งต่างๆ และ **edge** คือความสัมพันธ์ ตัวอย่าง: การติดต่อ (โทร, email), เครือข่ายสังคม (เพื่อน, ติดตาม, retweet), การอ้างอิง (citation, hyperlink), ผู้แต่งร่วม, วัตถุดิบที่ใช้คู่กันในสูตรอาหาร, router บน Internet, เที่ยวบินระหว่างสนามบิน ปัญหา *สะพานทั้งเจ็ดแห่ง Königsberg* ของ Euler ในปี 1736 เป็นจุดเริ่มต้นของทฤษฎีกราฟ",
      )},
      { h: L("Key features and network models", "คุณสมบัติหลักและ model ของ network") },
      { list: [
        L("**Degree distribution** P(k): the fraction of nodes with k edges. **Average path length:** average number of hops between two nodes. **Clustering coefficient:** how often a node's neighbours are also connected to each other.", "**Degree distribution** P(k): สัดส่วนของ node ที่มี k edge **Average path length:** จำนวน hop เฉลี่ยระหว่างสอง node **Clustering coefficient:** เพื่อนบ้านของ node เชื่อมกันเองบ่อยแค่ไหน"),
        L("**Random network** (Erdős–Rényi): edges added between random pairs. Degrees cluster around the average (bell-shaped). As edges are added, a **giant component** suddenly appears.", "**Random network** (Erdős–Rényi): เพิ่ม edge ระหว่างคู่ที่สุ่ม degree กระจุกรอบค่าเฉลี่ย (รูประฆัง) เมื่อเพิ่ม edge ไปเรื่อยๆ จะเกิด **giant component** ขึ้นอย่างฉับพลัน"),
        L("**Small-world network** (Watts–Strogatz): high clustering *and* short paths. Most links are local, but a few shortcuts link distant parts. This is 'six degrees of separation' (and the Six Degrees of Kevin Bacon game).", "**Small-world network** (Watts–Strogatz): clustering สูง *และ* เส้นทางสั้น link ส่วนใหญ่เป็นแบบใกล้ตัว แต่มีทางลัดไม่กี่เส้นเชื่อมส่วนที่ไกลกัน นี่คือ 'six degrees of separation' (และเกม Six Degrees of Kevin Bacon)"),
        L("**Scale-free network** (Barabási–Albert): grows over time, and new nodes prefer to attach to nodes that already have many links (**preferential attachment**, 'the rich get richer'). Result: a few huge **hubs** and a long tail (power-law degrees), like retweet networks or the web.", "**Scale-free network** (Barabási–Albert): โตขึ้นตามเวลา และ node ใหม่ชอบเชื่อมกับ node ที่มี link อยู่แล้วมาก (**preferential attachment**, 'คนรวยยิ่งรวย') ผลคือมี **hub** ใหญ่ไม่กี่ตัวและหางยาว (degree แบบ power law) เช่น เครือข่าย retweet หรือเว็บ"),
      ]},
      { h: L("Centrality: which nodes matter most?", "Centrality: node ไหนสำคัญที่สุด?") },
      { code: `degree        many direct connections          deg(v) / (n − 1)
closeness     close to everyone (few hops)     (n − 1) / Σ distance(v, u)
betweenness   lies on many shortest paths      share of shortest paths passing through v
              → a bridge / broker / bottleneck
eigenvector   connected to other important nodes (PageRank is a relative)

Star graph: centre C linked to leaves A, B, D, E (n = 5)
  C: degree 4/4 = 1.00   closeness 4/4 = 1.00     betweenness 1.00
     (all 6 leaf-to-leaf shortest paths go through C)
  A: degree 1/4 = 0.25   closeness 4/(1+2+2+2) = 0.57   betweenness 0`, lang: "text" },
      { p: L(
        "Uses: finding **influencers** to spread a message, people who **bridge** groups, and weak points in infrastructure. **Community detection** finds groups that are densely connected inside and sparsely connected to each other (Louvain, greedy modularity): this is clustering for graphs.",
        "การใช้งาน: หา **influencer** เพื่อกระจายข้อความ, คนที่เป็น **สะพาน** ระหว่างกลุ่ม และจุดอ่อนของโครงสร้างพื้นฐาน **Community detection** หากลุ่มที่เชื่อมกันหนาแน่นภายในแต่เชื่อมกันน้อยระหว่างกลุ่ม (Louvain, greedy modularity) นี่คือ clustering สำหรับกราฟ",
      )},
      { h: L("Drawing networks", "การวาด network") },
      { list: [
        L("**Node-link diagram:** good for topology, clusters and following paths; becomes a hairball when there are many edges, so layout matters. Size and colour of nodes can show centrality or community.", "**Node-link diagram:** ดี topology กลุ่ม และการไล่เส้นทาง แต่กลายเป็นก้อนขนเมื่อ edge มาก layout จึงสำคัญ ขนาดและสีของ node แสดง centrality หรือ community ได้"),
        L("**Force-directed layout:** edges act like springs pulling nodes together, nodes repel like charged particles; positions are updated until the system settles.", "**Force-directed layout:** edge ทำหน้าที่เหมือนสปริงดึง node เข้าหากัน และ node ผลักกันเหมือนอนุภาคมีประจุ ปรับตำแหน่งซ้ำจนระบบนิ่ง"),
        L("**Adjacency matrix:** one cell per pair; good for dense networks (clusters show as blocks, hubs as long lines), hard for following paths; node order matters.", "**Adjacency matrix:** หนึ่งช่องต่อคู่ ดีสำหรับ network ที่หนาแน่น (กลุ่มเห็นเป็นบล็อก hub เห็นเป็นเส้นยาว) แต่ไล่เส้นทางยาก และลำดับของ node มีผล"),
        L("**Hierarchical** (trees), **circular** (group similar nodes on a ring to see links between groups), **enclosure/treemap** (trees as nested areas), or **networks on a map**.", "**Hierarchical** (ต้นไม้), **circular** (จัด node ที่คล้ายกันเป็นกลุ่มบนวงกลมเพื่อดู link ระหว่างกลุ่ม), **enclosure/treemap** (ต้นไม้เป็นพื้นที่ซ้อนกัน) หรือ **network บนแผนที่**"),
      ]},
      { code: `import networkx as nx
from pyvis.network import Network

G = nx.karate_club_graph()                     # or nx.Graph(); G.add_edge("A", "B")
G.number_of_nodes(), G.number_of_edges(), G.degree(0), list(G.neighbors(0))

nx.degree_centrality(G)                        # also closeness_, betweenness_,
nx.betweenness_centrality(G)                   # eigenvector_centrality
communities = nx.community.louvain_communities(G, seed=42)

# generators for the three models
nx.erdos_renyi_graph(100, 0.05)                # random
nx.watts_strogatz_graph(100, 4, 0.1)           # small-world
nx.barabasi_albert_graph(100, 2)               # scale-free

pos = nx.spring_layout(G, seed=42)             # force-directed layout
nx.draw(G, pos, node_size=[3000 * c for c in nx.degree_centrality(G).values()])

net = Network(notebook=True)                   # interactive HTML (JavaScript)
net.from_nx(G); net.show("karate.html")`, lang: "py" },
      { summary: [
        L("Nodes = entities, edges = relationships; degree distribution, path length, clustering.", "node = สิ่งต่างๆ, edge = ความสัมพันธ์; degree distribution, path length, clustering"),
        L("Random (ER), small-world (WS: short paths + high clustering), scale-free (BA: hubs, preferential attachment).", "random (ER), small-world (WS: เส้นทางสั้น + clustering สูง), scale-free (BA: hub, preferential attachment)"),
        L("Centrality: degree, closeness, betweenness, eigenvector; community detection.", "centrality: degree, closeness, betweenness, eigenvector และ community detection"),
        L("Node-link with force-directed layout vs adjacency matrix; NetworkX + PyVis.", "node-link กับ force-directed layout เทียบกับ adjacency matrix; NetworkX + PyVis"),
      ]},
    ],
  },
  {
    section: DA,
    title: L("Spatial analysis and visualization", "Spatial analysis และ visualization"),
    blocks: [
      { p: L(
        "Most human activity happens somewhere, so most data is tied to a location: **geospatial data**. A **map** is the main way to visualise it and a powerful tool to analyse it. Because every geospatial data set refers to places on Earth, data from different sources can be **overlaid as layers** on one map: roads on top of land parcels on top of satellite imagery.",
        "กิจกรรมของมนุษย์ส่วนใหญ่เกิดขึ้นที่ใดที่หนึ่ง ข้อมูลส่วนใหญ่จึงผูกกับตำแหน่ง: **geospatial data** **แผนที่** คือวิธีหลักในการแสดงและเป็นเครื่องมือวิเคราะห์ที่ทรงพลัง เพราะข้อมูลเชิงพื้นที่ทุกชุดอ้างถึงตำแหน่งบนโลก ข้อมูลจากต่างแหล่งจึง **ซ้อนเป็น layer** บนแผนที่เดียวได้: ถนนอยู่บนแปลงที่ดินซึ่งอยู่บนภาพดาวเทียม",
      )},
      { code: `Basic types of spatial data
  points     a shop, a taxi pick-up, a reported problem
  lines      roads, routes, GPS tracks
  polygons   districts, land parcels, building footprints
  raster     a grid of values: satellite images, elevation, population density

Kinds of location data
  coordinates (latitude, longitude)       13.7383, 100.5320
  place name or street address            → geocoding turns it into coordinates
  proximity to a reference point          Wi-Fi access point ID, cell tower ID
  location + time                         movement, trajectories, change over time

Coordinate systems: WGS84 (EPSG:4326) lat/long in degrees, used by GPS and web maps;
projected systems (e.g. UTM zone 47N, EPSG:32647, for Bangkok) use metres, needed
for accurate distances and areas.`, lang: "text" },
      { h: L("Where location data comes from", "ข้อมูลตำแหน่งมาจากไหน") },
      { list: [
        L("**Base maps:** Google Maps (road, satellite, Street View 360° images, 3D buildings), OpenStreetMap (built by volunteers, like Wikipedia), government land-parcel maps.", "**Base map:** Google Maps (ถนน, ดาวเทียม, ภาพ 360° ของ Street View, อาคาร 3 มิติ), OpenStreetMap (อาสาสมัครช่วยกันสร้าง คล้าย Wikipedia), แผนที่แปลงที่ดินของภาครัฐ"),
        L("**Mapping techniques:** photogrammetry and **LiDAR** (light detection and ranging) from aircraft, drones and mobile mapping vehicles, now even indoors.", "**เทคนิคทำแผนที่:** photogrammetry และ **LiDAR** (light detection and ranging) จากเครื่องบิน โดรน และรถทำแผนที่ ปัจจุบันทำได้แม้ในอาคาร"),
        L("**Positioning:** GPS outdoors; Wi-Fi and Bluetooth beacons indoors (by triangulating signal strength).", "**การระบุตำแหน่ง:** GPS นอกอาคาร Wi-Fi และ Bluetooth beacon ในอาคาร (ใช้ความแรงสัญญาณหาตำแหน่งแบบสามเหลี่ยม)"),
        L("**People and devices as sensors:** phones, vehicles and citizen reports, e.g. Traffy Fondue (city problem reports with coordinates), Airbnb listings, taxi GPS traces.", "**คนและอุปกรณ์เป็นเซนเซอร์:** มือถือ ยานพาหนะ และรายงานจากประชาชน เช่น Traffy Fondue (แจ้งปัญหาเมืองพร้อมพิกัด), รายการที่พักของ Airbnb, ร่องรอย GPS ของแท็กซี่"),
      ]},
      { h: L("Common analyses", "การวิเคราะห์ที่พบบ่อย") },
      { list: [
        L("**Point maps and clusters:** plot every report; cluster markers when there are thousands.", "**แผนที่จุดและการจัดกลุ่ม:** พล็อตทุกรายการ และรวม marker เป็นกลุ่มเมื่อมีหลายพัน"),
        L("**Heat maps / density maps:** where events concentrate, e.g. taxi pick-ups vs drop-offs, weekdays vs weekends.", "**Heat map / density map:** เหตุการณ์กระจุกตัวที่ไหน เช่น จุดรับกับจุดส่งของแท็กซี่ วันธรรมดากับวันหยุด"),
        L("**Choropleth:** colour each area (district, province) by a value; normalise by population or area so big regions don't dominate.", "**Choropleth:** ระบายสีแต่ละพื้นที่ (เขต จังหวัด) ตามค่า ควร normalise ด้วยประชากรหรือพื้นที่เพื่อไม่ให้พื้นที่ใหญ่ครอบงำ"),
        L("**Movement:** speeds from GPS traces → a traffic congestion index by road and time.", "**การเคลื่อนที่:** ความเร็วจากร่องรอย GPS → ดัชนีความหนาแน่นจราจรตามถนนและเวลา"),
        L("**Applications:** navigation and route planning, geodemographic customer segmentation, targeted marketing, choosing branch locations, real-estate valuation and risk assessment.", "**การใช้งาน:** นำทางและวางแผนเส้นทาง, แบ่งกลุ่มลูกค้าตามพื้นที่และประชากร, การตลาดแบบเจาะกลุ่ม, เลือกทำเลสาขา, ประเมินราคาอสังหาริมทรัพย์และความเสี่ยง"),
      ]},
      { code: `import pandas as pd, folium
from folium.plugins import MarkerCluster, HeatMap

df = pd.read_csv("reports.csv")                 # columns: lat, lon, type
m = folium.Map(location=[13.7563, 100.5018], zoom_start=11)   # Bangkok

cluster = MarkerCluster().add_to(m)
for r in df.itertuples():
    folium.Marker([r.lat, r.lon], popup=r.type).add_to(cluster)

HeatMap(df[["lat", "lon"]].values.tolist(), radius=12).add_to(m)
m.save("map.html")

# polygons and spatial joins: geopandas
import geopandas as gpd
districts = gpd.read_file("bangkok_districts.geojson")
pts = gpd.GeoDataFrame(df, geometry=gpd.points_from_xy(df.lon, df.lat), crs="EPSG:4326")
counts = gpd.sjoin(pts, districts.to_crs("EPSG:4326")).groupby("district").size()`, lang: "py" },
      { summary: [
        L("Geospatial data: points, lines, polygons, raster; layers overlay on a base map.", "ข้อมูลเชิงพื้นที่: จุด เส้น polygon raster ซ้อนเป็น layer บน base map"),
        L("Location = coordinates, address (geocode), proximity (Wi-Fi/cell), + time = movement.", "ตำแหน่ง = พิกัด, ที่อยู่ (geocode), ความใกล้ (Wi-Fi/เสาสัญญาณ), + เวลา = การเคลื่อนที่"),
        L("WGS84 lat/long for display; projected (UTM, metres) for distance and area.", "WGS84 lat/long สำหรับแสดงผล ส่วนระบบที่ฉาย (UTM, เมตร) สำหรับระยะทางและพื้นที่"),
        L("Point clusters, heat maps, choropleths; folium and geopandas.", "จุดแบบ cluster, heat map, choropleth; folium และ geopandas"),
      ]},
    ],
  },
];
