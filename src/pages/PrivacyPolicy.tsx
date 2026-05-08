import { motion } from 'motion/react';

export default function PrivacyPolicy() {
  return (
    <main className="pt-32 pb-24">
      <div className="container-custom max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm"
        >
          <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
            <p className="text-sm text-slate-400">Last updated: May 7, 2026</p>
            
            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
              <p>We collect information that you provide directly to us, such as when you create an account, fill out a contact form, or communicate with us.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. How We Use Your Information</h2>
              <p>We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to protect our users.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Data Sharing</h2>
              <p>We do not share your personal information with third parties except as required by law or with your explicit consent.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Security</h2>
              <p>We implement appropriate technical and organizational measures to protect the security of your personal information.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Your Rights</h2>
              <p>You have the right to access, correct, or delete your personal information that we hold. Please contact us to exercise these rights.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at hello@ironiclab.site.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
