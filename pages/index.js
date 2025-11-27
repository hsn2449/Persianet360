import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";
export default function Home() {
  const destinations = [{ name: "اصفهان", image: "/images/destination1.jpg" },{ name: "شیراز", image: "/images/destination2.jpg" },{ name: "تبریز", image: "/images/destination3.jpg" }];
  return (<><Head><title>پرشیانت۳۶۰ | گردشگری مجازی ایران</title><meta name="description" content="سفرهای مجازی ۳۶۰ درجه ایران با پرشیانت۳۶۰" /></Head><Header /><Hero /><section id="destinations" className="p-12 bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-6">{destinations.map((dest, i) => (<DestinationCard key={i} {...dest} />))}</section></>); }