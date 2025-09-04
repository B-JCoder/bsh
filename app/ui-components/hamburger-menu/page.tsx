import { HamburgerMenu } from "@/components/ui/hamburger-menu"

export default function HamburgerMenuDemo() {
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8">Hamburger Menu Component</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-6 border rounded-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Default</h2>
          <HamburgerMenu />
          <p className="mt-4 text-sm text-muted-foreground text-center">
            Default hamburger menu with standard settings
          </p>
        </div>

        <div className="p-6 border rounded-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Large Size</h2>
          <HamburgerMenu size={36} thickness={3} />
          <p className="mt-4 text-sm text-muted-foreground text-center">Larger size (36px) with thicker lines (3px)</p>
        </div>

        <div className="p-6 border rounded-lg flex flex-col items-center bg-primary/10">
          <h2 className="text-xl font-semibold mb-4">Custom Color</h2>
          <HamburgerMenu color="hsl(var(--primary))" />
          <p className="mt-4 text-sm text-muted-foreground text-center">Custom color using primary theme color</p>
        </div>

        <div className="p-6 border rounded-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Slow Animation</h2>
          <HamburgerMenu animationDuration={600} />
          <p className="mt-4 text-sm text-muted-foreground text-center">Slower animation duration (600ms)</p>
        </div>

        <div className="p-6 border rounded-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Initially Open</h2>
          <HamburgerMenu isOpen={true} />
          <p className="mt-4 text-sm text-muted-foreground text-center">Hamburger menu initialized in open state</p>
        </div>

        <div className="p-6 border rounded-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Custom Style</h2>
          <HamburgerMenu
            className="bg-primary/20 p-3 rounded-full hover:bg-primary/30 transition-colors"
            thickness={2.5}
          />
          <p className="mt-4 text-sm text-muted-foreground text-center">
            Custom styling with background and hover effects
          </p>
        </div>
      </div>
    </div>
  )
}
