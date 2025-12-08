<nav class="bg-black py-2 overflow-hidden sticky top-0 z-50">
    <div class="flex justify-center">
        <div x-data="{ messages: [
                ' Get 10% off your first custom shirt',
                '💸 Use code WELCOME10',
                '🛒 Checkout now and save big!'
            ], active: 0 }"
             x-init="setInterval(() => { active = (active + 1) % messages.length }, 3000)"
             class="text-center text-white font-medium text-xs h-5 flex items-center justify-center">

            <template x-for="(msg, i) in messages" :key="i">
                <p x-show="active === i"
                   x-transition:enter="transition ease-out duration-700"
                   x-transition:enter-start="opacity-0 translate-y-2"
                   x-transition:enter-end="opacity-100 translate-y-0"
                   x-transition:leave="transition ease-in duration-500"
                   x-transition:leave-start="opacity-100 translate-y-0"
                   x-transition:leave-end="opacity-0 -translate-y-2"
                   class="absolute w-full text-center">
                    <span x-text="msg"></span>
                </p>
            </template>
        </div>
    </div>
</nav>

<div class="relative overflow-hidden h-[400px]">
    <!-- Logo Overlay -->
    <img 
        src="{{ asset('assets/images/logo.png') }}" 
        alt="Logo" 
        class="absolute top-0 left-4 h-25 w-auto z-50"
    >

    <!-- 3D Spline Viewer -->
    <spline-viewer 
        url="https://prod.spline.design/G1OraqElJFYi2i8J/scene.splinecode"
        background="#0f172b"
        class="w-full h-[700px] -mt-61 "
    ></spline-viewer>
</div>

    <!-- second section -->
    <section class="relative text-white py-16 px-6 bg-[#0f172b] overflow-hidden">
        <!-- Fade at the top -->
        <div class="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0f172b] to-transparent"></div>
        <div class="relative max-w-5xl mx-auto text-center mt-12">
        <h2 class="text-3xl font-bold mb-4">Design Your Perfect Shirt</h2>
        <p class="text-sm opacity-90">
            Customize every detail—from fabric to print. Your creativity, your rules.
        </p>
        </div>
    </section>


        <!-- Third Section: Customizable T-Shirts -->
              <section 
              x-data="{ show: false }" 
              x-intersect.once="show = true"
              class="relative bg-[#0f172b] text-white py-32 px-8 overflow-hidden"
              >
              <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

              <!-- Left Floating Text -->
              <div 
                  class="text-start space-y-8 transition-all duration-1000 sticky top-24 z-50"
                  x-show="show"
                  x-transition:enter="transition ease-out duration-1000"
                  x-transition:enter-start="opacity-0 -translate-x-10"
                  x-transition:enter-end="opacity-100 translate-x-0"
              >
                <h1 class="text-5xl md:text-6xl font-extrabold leading-tight">
                  Design and <br>
                  customize your <br>
                  shirt with ease
                </h1>
                <p class="text-gray-300 max-w-md">
                  Bring your creativity to life — create your own shirts in real time. 
                  Pick your fit, color, and logo placement, then see it instantly on screen.
                </p>
                <div class="space-y-3">
                  <p class="text-lg font-semibold">Design Freely</p>
                  <p class="text-gray-400">
                    No limits, no templates — every shirt is your own original design.
                  </p>
                  <p class="text-lg font-semibold">Go Beyond Basics</p>
                  <p class="text-gray-400">
                    Customize every detail: text, color, and graphics — your style, your brand.
                  </p>
                  <p class="text-lg font-semibold">Free & Unlimited</p>
                  <p class="text-gray-400">
                    Experiment endlessly without restrictions or hidden costs.
                  </p>
                </div>
              </div>

            <!-- Right Floating Image with Alpine Motion --><!-- Right Floating Image with Mouse Rotation -->
        <div 
        x-data="{ 
            rotateX: 0,
            rotateY: 0,
            handleMouseMove(event) {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                // Calculate rotation relative to cursor position
                const rotateRange = 15; // degrees of rotation
                this.rotateY = ((x - centerX) / centerX) * rotateRange; // left/right
                this.rotateX = -((y - centerY) / centerY) * rotateRange; // up/down
            },
            resetRotation() {
                this.rotateX = 0;
                this.rotateY = 0;
            }
        }"
        @mousemove="handleMouseMove"
        @mouseleave="resetRotation"
        class="flex justify-center md:justify-end relative perspective-1000"
        >
        <img 
            src="{{ asset('assets/images/white t shirt.png') }}" 
            alt="Custom Shirt Preview"
            :style="`transform: rotateX(${rotateX}deg) rotateY(${rotateY}deg); transition: transform 0.1s ease-out;`"
            class="w-full max-w-sm sm:max-w-md"
        />
        </div>
              </div>
        </section>

        <section 
        x-data="{
            colors: [
                { name: 'White', filter: 'brightness(1) saturate(0.1)' },
                { name: 'Black', filter: 'brightness(0.1) saturate(0.3)' },
                { name: 'Red', filter: 'sepia(0.4) saturate(4) hue-rotate(-10deg) brightness(0.9)' },
                { name: 'Blue', filter: 'sepia(0.3) saturate(3) hue-rotate(180deg) brightness(0.9)' },
                { name: 'Teal', filter: 'sepia(0.3) saturate(2.5) hue-rotate(140deg) brightness(0.9)' },
                { name: 'Orange', filter: 'sepia(0.4) saturate(3.5) hue-rotate(10deg) brightness(1)' },
                { name: 'Yellow', filter: 'sepia(0.3) saturate(3) hue-rotate(45deg) brightness(1.05)' },
                { name: 'Gray', filter: 'brightness(0.6) saturate(0.2)' },
                { name: 'Purple', filter: 'sepia(0.4) saturate(3) hue-rotate(250deg) brightness(0.95)' },
                { name: 'Green', filter: 'sepia(0.3) saturate(2.5) hue-rotate(90deg) brightness(0.9)' },
            ]
        }"
        class="py-12 bg-transparent"
    >
        <div class="flex flex-wrap justify-center gap-6 px-4 md:px-6">
            <template x-for="(color, index) in colors" :key="index">
                <div class="flex flex-col items-center">
                    <img 
                        src="{{ asset('assets/images/white t shirt.png') }}" 
                        alt="T-Shirt"
                        class="w-24 sm:w-28 md:w-36 lg:w-44 transition-all duration-1000 ease-in-out"
                        :style="`filter: ${color.filter}; will-change: filter;`"
                    />
                    <p class="mt-2 text-xs sm:text-sm md:text-base text-gray-600 font-semibold" x-text="color.name"></p>
                </div>
            </template>
        </div>
    </section>
    