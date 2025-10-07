export default function handler(req, res) {
  const images = [
    "https://raw.githubusercontent.com/fallosprey/gorp-tsu-welcome-images/main/img/1.jpg",
    "https://raw.githubusercontent.com/fallosprey/gorp-tsu-welcome-images/main/img/2.jpg",
    "https://raw.githubusercontent.com/fallosprey/gorp-tsu-welcome-images/main/img/3.jpg",
    "https://raw.githubusercontent.com/fallosprey/gorp-tsu-welcome-images/main/img/4.jpg",
    "https://raw.githubusercontent.com/fallosprey/gorp-tsu-welcome-images/main/img/5.jpg",
    "https://raw.githubusercontent.com/fallosprey/gorp-tsu-welcome-images/main/img/6.jpg"
  ];

  const randomImage = images[Math.floor(Math.random() * images.length)];
  res.writeHead(302, { Location: randomImage });
  res.end();
}
