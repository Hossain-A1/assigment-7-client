"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

// ✅ Zod Validation Schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      //api call here
      toast("Message Sent 🎉");
      reset();
    } catch (error) {
      console.log(error);
      toast("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className='max-w-4xl mx-auto px-6 py-16'
    >
      <div className='text-center mb-10'>
        <h1 className='text-4xl font-bold mb-2'>Get in Touch</h1>
        <p className='text-gray-500 dark:text-gray-400'>
          Have a question or want to collaborate? Send me a message!
        </p>
      </div>

      <div className='grid md:grid-cols-2 gap-8'>
        {/* Left Info Card */}
        <Card className='bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900 border-none shadow-md'>
          <CardHeader>
            <CardTitle>Contact Info</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4 text-gray-600 dark:text-gray-300'>
            <div className='flex items-center gap-3'>
              <Mail className='h-5 w-5 text-indigo-500' />
              <span>mrhossainahmed7@gmail.com</span>
            </div>
            <div className='flex items-center gap-3'>
              <Phone className='h-5 w-5 text-indigo-500' />
              <span>+880 1234-567890</span>
            </div>
            <div className='flex items-center gap-3'>
              <MapPin className='h-5 w-5 text-indigo-500' />
              <span>Dhaka, Bangladesh</span>
            </div>
          </CardContent>
        </Card>

        {/* Right Contact Form */}
        <Card className='shadow-lg'>
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className='space-y-5'
              noValidate
            >
              <div>
                <Input
                  placeholder='Your Name'
                  {...register("name")}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                  <p className='text-sm text-red-500 mt-1'>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <Input
                  type='email'
                  placeholder='Your Email'
                  {...register("email")}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                  <p className='text-sm text-red-500 mt-1'>
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Textarea
                  placeholder='Your Message'
                  rows={5}
                  {...register("message")}
                  className={errors.message ? "border-red-500" : ""}
                />
                {errors.message && (
                  <p className='text-sm text-red-500 mt-1'>
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type='submit'
                className='w-full bg-indigo-600 hover:bg-indigo-700 text-white'
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
};

export default Contact;
