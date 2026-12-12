"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Plus, User } from "lucide-react";
import { useState } from "react";
import { navItems, DEFAULT_ACTIVE_TAB } from "@/constants/navigation";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState<number>(DEFAULT_ACTIVE_TAB);
  const isLogin = false;

  return (
    <nav>
      
    </nav>
  );
}
