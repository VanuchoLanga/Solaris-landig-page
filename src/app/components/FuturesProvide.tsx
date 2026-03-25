export function FuturesProvide() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Futures That We Provide
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive range of renewable energy solutions designed to meet 
            the diverse needs of residential and commercial clients.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1 - Wind Energy */}
          <div className="group relative overflow-hidden rounded-3xl h-[400px] cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1732559207172-570f74930b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kJTIwdHVyYmluZXMlMjBibHVlJTIwc2t5fGVufDF8fHx8MTc3NDM2MjU3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Wind turbines"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-2xl mb-2">Wind Energy Solutions</h3>
              <p className="text-white/90 text-sm">
                Harness the power of wind with our advanced turbine technology
              </p>
            </div>
          </div>

          {/* Card 2 - Solar Fields */}
          <div className="group relative overflow-hidden rounded-3xl h-[400px] cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1721290174144-fcdc8d0c7487?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kJTIwdHVyYmluZXMlMjBmaWVsZCUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzQzNjI1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Wind turbines in field"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-2xl mb-2">Large-Scale Installations</h3>
              <p className="text-white/90 text-sm">
                Commercial solar and wind farm solutions for maximum output
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
