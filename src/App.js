import "./styles.css";
import Button from "./components/Button";
import Customization from "./components/Customization";
import Appbar from "./components/Appbar";
import Card from "./components/Card";
import Pagination from "./components/Pagination";
import Footer from "./components/Footer";

export default function App() {
  const cards = [
    {
      id: 1,
      image:
        "https://service-cdn.coconala.com/resize/1220/1240/service_images/original/4e403dbd-4307321.png",
      title: "Graffiti 1",
    },
    {
      id: 2,
      image:
        "https://service-cdn.coconala.com/resize/1220/1240/service_images/original/f4655a70-4307320.png",
      title: "Graffiti 2",
    },
    {
      id: 3,
      image:
        "https://service-cdn.coconala.com/resize/1220/1240/service_images/original/ca9e80c6-4303858.png",
      title: "Graffiti 3",
    },
    {
      id: 4,
      image:
        "https://lens.suzuri.jp/v3/500x500/sticker/m/white/2581276/1572960675-2520x2992.png.0.9785+0.0+0.0028.webp?h=ae3c2068514d43bf16e09236bc3737acc7345140&printed=true",
      title: "404 Not found ",
    },
    {
      id: 5,
      image:
        "https://cdn.dribbble.com/userupload/26040257/file/original-780e06917c11cacab0bc2b54e1d19c67.png",
      title: "Monster 1",
    },
    {
      id: 6,
      image:
        "https://bellyfloprhino.com/cdn/shop/products/fink2_evildead-thegeek_1024x1024@2x.png?v=1593802253",
      title: "Monster 2",
    },
    {
      id: 7,
      image:
        "https://static.mercdn.net/item/detail/orig/photos/m78529354812_1.jpg?1746768071",
      title: "Random Stickers 1",
    },
    {
      id: 8,
      image:
        "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0106/users/2b61e5f5da46c2a6bb83f6dbab87b5398e063898/i-img1200x1200-1749806379902bok6tf.jpg",
      title: "Random Stickers 2",
    },
    {
      id: 9,
      image:
        "https://static.mercdn.net/item/detail/orig/photos/m70231025624_1.jpg?1759552385",
      title: "Random Stickers 3",
    },
  ];

  return (
    <div className="App">
      <h1>404 Stickers</h1>
      <Button />
      <Customization />
      <Appbar />

      {/* カードを3列に表示 */}
      <div className="card-container">
        {cards.map((card) => (
          <Card key={card.id} image={card.image} title={card.title} />
        ))}
      </div>

      {/* 他のコンポーネント */}
      <div className="card-container">{/* カードなど */}</div>

      {/* フッター */}
      <Pagination />
      <Footer />
    </div>
  );
}
