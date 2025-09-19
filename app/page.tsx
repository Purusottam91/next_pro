"use client";
import React from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="home-container">
      <Navbar />
      {/* <h1 className="text-center font-bold text-5xl ">Welcome to My Homepage</h1> */}
      <motion.h1 className="text-center font-bold text-5xl"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}>
        Wellcome To my Homepage
      </motion.h1>
      {/* <p className="text-center text-2xl top-10px">This is a simple React page with animation.</p> */}
      <motion.p className="text-center text-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}>
        This is simple React page with animation
      </motion.p>
    </div>
  );
};

export default Home;
