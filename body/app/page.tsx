import Image from "next/image";

export default function Home() {
  return (
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FitFrenzy Flex Fest - Home</title>
    <link rel="icon" type="image/x-icon" href="/static/favicon.ico">
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js"></script>
</head>
<body class="bg-gray-100">
    <custom-navbar></custom-navbar>
    
    <!-- Hero Section -->
    <div id="hero" class="relative h-screen flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0 bg-black opacity-50 z-10"></div>
        <div class="relative z-20 text-center px-4">
            <h1 class="text-5xl md:text-7xl font-bold text-white mb-6">Transform <span class="text-yellow-400">Your Body</span></h1>
            <p class="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto">Join our community and start your fitness journey today with personalized workout plans</p>
            <div class="flex gap-4 justify-center">
                <a href="/signup.html" class="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-full transition duration-300">Get Started</a>
                <a href="/workouts.html" class="bg-transparent hover:bg-white hover:text-black text-white font-bold py-3 px-6 border-2 border-white rounded-full transition duration-300">Explore Workouts</a>
            </div>
        </div>
    </div>
    <!-- Workout Categories -->
    <section class="py-8 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-8">Browse Our <span class="text-yellow-500">Categories</span></h2>
        <category-buttons></category-buttons>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 px-4 bg-white">
<div class="max-w-6xl mx-auto">
            <h2 class="text-3xl md:text-4xl font-bold text-center mb-16">Why Choose <span class="text-yellow-500">FitFrenzy</span></h2>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="bg-gray-100 p-8 rounded-xl hover:shadow-xl transition duration-300">
                    <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                        <i data-feather="activity" class="text-yellow-500 w-8 h-8"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3">Personalized Plans</h3>
                    <p class="text-gray-600">Customized workout routines tailored to your goals and fitness level.</p>
                </div>
                
                <div class="bg-gray-100 p-8 rounded-xl hover:shadow-xl transition duration-300">
                    <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                        <i data-feather="users" class="text-yellow-500 w-8 h-8"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3">Expert Coaches</h3>
                    <p class="text-gray-600">Learn from certified trainers with years of experience.</p>
                </div>
                
                <div class="bg-gray-100 p-8 rounded-xl hover:shadow-xl transition duration-300">
                    <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                        <i data-feather="bar-chart-2" class="text-yellow-500 w-8 h-8"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3">Progress Tracking</h3>
                    <p class="text-gray-600">Monitor your improvements with our advanced tracking system.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="py-20 px-4 bg-gray-100">
        <div class="max-w-6xl mx-auto">
            <h2 class="text-3xl md:text-4xl font-bold text-center mb-16">Success <span class="text-yellow-500">Stories</span></h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-white p-8 rounded-xl shadow-lg">
                    <div class="flex items-center mb-4">
                        <img src="http://static.photos/people/200x200/1" alt="Alex" class="w-16 h-16 rounded-full object-cover mr-4">
                        <div>
                            <h4 class="font-bold">Alex Johnson</h4>
                            <p class="text-yellow-500">Lost 25kg in 6 months</p>
                        </div>
                    </div>
                    <p class="text-gray-600 italic">"FitFrenzy completely transformed my life. The trainers are amazing and the community support kept me motivated throughout my journey!"</p>
                </div>
                
                <div class="bg-white p-8 rounded-xl shadow-lg">
                    <div class="flex items-center mb-4">
                        <img src="http://static.photos/people/200x200/2" alt="Sarah" class="w-16 h-16 rounded-full object-cover mr-4">
                        <div>
                            <h4 class="font-bold">Sarah Williams</h4>
                            <p class="text-yellow-500">Gained 8kg muscle</p>
                        </div>
                    </div>
                    <p class="text-gray-600 italic">"I never thought I could achieve this level of fitness. The personalized plans made all the difference. Highly recommended!"</p>
                </div>
            </div>
        </div>
    </section>

    import Image from "next/image";

    export default function Home() {
        return (
            <>
                {/* Hero Section (adapted from original) */}
                <div id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-black opacity-50 z-10" />
                    <div className="relative z-20 text-center px-4">
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Transform <span className="text-yellow-400">Your Body</span></h1>
                        <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto">Join our community and start your fitness journey today with personalized workout plans</p>
                        <div className="flex gap-4 justify-center">
                            <a href="/signup.html" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-full transition duration-300">Get Started</a>
                            <a href="/workouts.html" className="bg-transparent hover:bg-white hover:text-black text-white font-bold py-3 px-6 border-2 border-white rounded-full transition duration-300">Explore Workouts</a>
                        </div>
                    </div>
                </div>

                {/* Workout Categories */}
                <section className="py-8 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Browse Our <span className="text-yellow-500">Categories</span></h2>
                        <category-buttons />
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Why Choose <span className="text-yellow-500">FitFrenzy</span></h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-gray-100 p-8 rounded-xl hover:shadow-xl transition duration-300">
                                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                                    <i data-feather="activity" className="text-yellow-500 w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Personalized Plans</h3>
                                <p className="text-gray-600">Customized workout routines tailored to your goals and fitness level.</p>
                            </div>

                            <div className="bg-gray-100 p-8 rounded-xl hover:shadow-xl transition duration-300">
                                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                                    <i data-feather="users" className="text-yellow-500 w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Expert Coaches</h3>
                                <p className="text-gray-600">Learn from certified trainers with years of experience.</p>
                            </div>

                            <div className="bg-gray-100 p-8 rounded-xl hover:shadow-xl transition duration-300">
                                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                                    <i data-feather="bar-chart-2" className="text-yellow-500 w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Progress Tracking</h3>
                                <p className="text-gray-600">Monitor your improvements with our advanced tracking system.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-20 px-4 bg-gray-100">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Success <span className="text-yellow-500">Stories</span></h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white p-8 rounded-xl shadow-lg">
                                <div className="flex items-center mb-4">
                                    <img src="http://static.photos/people/200x200/1" alt="Alex" className="w-16 h-16 rounded-full object-cover mr-4" />
                                    <div>
                                        <h4 className="font-bold">Alex Johnson</h4>
                                        <p className="text-yellow-500">Lost 25kg in 6 months</p>
                                    </div>
                                </div>
                                <p className="text-gray-600 italic">"FitFrenzy completely transformed my life. The trainers are amazing and the community support kept me motivated throughout my journey!"</p>
                            </div>

                            <div className="bg-white p-8 rounded-xl shadow-lg">
                                <div className="flex items-center mb-4">
                                    <img src="http://static.photos/people/200x200/2" alt="Sarah" className="w-16 h-16 rounded-full object-cover mr-4" />
                                    <div>
                                        <h4 className="font-bold">Sarah Williams</h4>
                                        <p className="text-yellow-500">Gained 8kg muscle</p>
                                    </div>
                                </div>
                                <p className="text-gray-600 italic">"I never thought I could achieve this level of fitness. The personalized plans made all the difference. Highly recommended!"</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 px-4 bg-yellow-500">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Fitness Journey?</h2>
                        <p className="text-xl mb-8">Join thousands of others who have transformed their lives with FitFrenzy</p>
                        <a href="/signup.html" className="bg-black hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-full inline-block transition duration-300">Sign Up Now</a>
                    </div>
                </section>

                <custom-footer />
            </>
        );
    }
