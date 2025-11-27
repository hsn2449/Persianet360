import React from "react";
import { motion } from "framer-motion";
export default function DestinationCard({ image, name }) { return (<motion.div whileHover={{ scale: 1.05 }} className="bg-white shadow-lg rounded-lg overflow-hidden"><img src={image} alt={name} className="w-full h-48 object-cover" /><div className="p-4"><h3 className="text-xl font-bold">{name}</h3></div></motion.div>); }