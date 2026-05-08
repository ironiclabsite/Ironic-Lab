import { motion } from 'motion/react';

export default function TermsOfService() {
  return (
    <main className="pt-32 pb-24">
      <div className="container-custom max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm"
        >
          <h1 className="text-4xl font-display font-bold mb-8">Terms of Service</h1>
          <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
            <p className="text-sm text-slate-400">Last updated: May 7, 2026</p>
            
            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h2>
              <p>By accessing and using Ironic Lab's services, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Use License</h2>
              <p>Permission is granted to temporarily download one copy of the materials (information or software) on Ironic Lab's website for personal, non-commercial transitory viewing only.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Disclaimer</h2>
              <p>The materials on Ironic Lab's website are provided on an 'as is' basis. Ironic Lab makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Limitations</h2>
              <p>In no event shall Ironic Lab or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Ironic Lab's website.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Contact Information</h2>
              <p>If you have any questions about these Terms, please contact us at hello@ironiclab.site.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
