"use client";

import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/react";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navbar maxWidth="xl" isBordered>
        <NavbarBrand>
          <p className="text-2xl font-bold text-primary">Waves</p>
        </NavbarBrand>
        <NavbarContent justify="end">
          <NavbarItem>
            <ThemeSwitcher />
          </NavbarItem>
          <NavbarItem>
            <Button color="primary" variant="flat">
              Login
            </Button>
          </NavbarItem>
          <NavbarItem>
            <Button color="primary" variant="solid">
              Sign Up
            </Button>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center px-6 py-24">
        <div className="max-w-2xl text-center">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Ride the <span className="text-primary">Wave</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-default-500">
            Connect with friends, share your moments, and discover communities.
            Waves brings people together.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button color="primary" size="lg" variant="solid">
              Get Started
            </Button>
            <Button color="secondary" size="lg" variant="bordered">
              Learn More
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
