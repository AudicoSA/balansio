'use client'

import { useRef, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'

type RegularTestimonial = {
  type?: 'regular'
  name: string
  role: string
  image: string
  text: string
  rating: number
}

type VideoTestimonial = {
  type: 'video'
  name: string
  role: string
  thumbnail: string
  text: string
}

type Testimonial = RegularTestimonial | VideoTestimonial

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const testimonials: Testimonial[] = [
    {
      name: "David Mokoena",
      role: "Owner, Tech Solutions SA",
      image: "/testimonial1.jpg",
      text: "Balansio has saved me countless hours every month. The AI categorization is incredibly accurate, and the Xero integration is seamless. I can now focus on growing my business instead of wrestling with spreadsheets.",
      rating: 5
    },
    {
      name: "Sarah van der Merwe",
      role: "Restaurant Owner",
      image: "/testimonial2.jpg",
      text: "As a restaurant owner, I deal with dozens of receipts daily. Balansio's WhatsApp integration is a game-changer. I simply snap a photo and send it - everything else is automatic. It's like having a dedicated bookkeeper at a fraction of the cost.",
      rating: 5
    },
    {
      name: "James Naidoo",
      role: "Retail Shop Owner",
      image: "/testimonial3.jpg",
      text: "I was skeptical about AI bookkeeping at first, but Balansio has proven to be more reliable than my previous bookkeeper. The SARS compliance features give me peace of mind, and the monthly reports are crystal clear.",
      rating: 5
    },
    {
      type: "video",
      name: "Client Success Story",
      role: "Watch how Balansio transformed their business",
      thumbnail: "/testimonial1.jpg",
      text: "See how our clients are saving hours every week with AI-powered bookkeeping"
    }
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-3">
            CLIENT TESTIMONIALS
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join hundreds of small business owners who trust Balansio with their bookkeeping
          </p>
        </motion.div>

        <div className="relative max-w-7xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex-[0_0_100%] md:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  {testimonial.type === 'video' ? (
                    <div className="relative h-full bg-gradient-to-br from-navy-900 to-teal-900 rounded-2xl overflow-hidden group cursor-pointer shadow-xl hover:shadow-2xl transition-shadow">
                      <div className="absolute inset-0">
                        <Image
                          src={testimonial.thumbnail || '/testimonial1.jpg'}
                          alt="Video testimonial"
                          fill
                          className="object-cover opacity-40"
                        />
                      </div>
                      <div className="relative h-full flex flex-col items-center justify-center p-10 min-h-[400px]">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 group-hover:bg-white/30 transition-colors">
                          <Play className="w-10 h-10 text-white ml-1" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 text-center">
                          {testimonial.name}
                        </h3>
                        <p className="text-teal-200 text-center mb-4">{testimonial.role}</p>
                        <p className="text-white/90 text-center text-sm">
                          {testimonial.text}
                        </p>
                      </div>
                    </div>
                  ) : 'image' in testimonial ? (
                    <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all h-full flex flex-col min-h-[400px]">
                      <div className="flex items-center gap-1 mb-6">
                        {[...Array(testimonial.rating as number)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>

                      <p className="text-gray-700 mb-8 leading-relaxed text-lg flex-grow">
                        &quot;{testimonial.text}&quot;
                      </p>

                      <div className="flex items-center gap-4 mt-auto">
                        <div className="w-16 h-16 rounded-full overflow-hidden relative bg-gray-200 flex-shrink-0">
                          <Image
                            src={'image' in testimonial ? testimonial.image : ''}
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-semibold text-navy-900 text-lg">{testimonial.name}</div>
                          <div className="text-sm text-gray-600">{testimonial.role}</div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  )
}
