import Hero from "./Hero";

export default function Home() {
  return (
    <>
      <a href="#projects" className="skip-link">Skip to projects</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Neuroaxis AI home">NEUROAXIS <small>AI</small></a>
        <nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#about">About</a><a className="nav-contact" href="#contact">Let&apos;s connect <span aria-hidden="true">↗</span></a></nav>
      </header>
      <main>
        <Hero />
        <div className="content-sections">
<section
  id="projects"
  className="scroll-mt-32 mt-20 max-w-6xl mx-auto px-6"
>
  <div className="section-heading"><div><p className="eyebrow">01 / APPLIED INTELLIGENCE</p><h2>Featured Projects<span style={{ color: "#a48abd" }}>.</span></h2></div><p>Medical imaging and glucose forecasting.<br />Explore six applications of healthcare AI.</p></div>
  <div className="grid md:grid-cols-2 gap-8">
    <div>
      <p className="hero-subtitle uppercase">Completed · Glucose forecasting</p>
      <h3 className="mb-4">GlucoCare AI</h3>
      <p>Two LightGBM models use six glucose readings taken five minutes apart to forecast glucose and estimate the risk of a new hypoglycemic episode.</p>
      <div className="my-5 border-y border-white/10 py-4 text-sm leading-6 text-zinc-300">
        <p className="mb-2 text-xs text-purple-200">Retrospective test results</p>
        <p><strong>REG · 30-minute forecast</strong><br />MAE 15.86 mg/dL · RMSE 22.89 mg/dL</p>
        <p className="mt-2"><strong>HIPO · Episode recall</strong><br />82.16% at 5–30 min · 46.67% at 15–30 min before onset</p>
      </div>
      <p className="text-sm leading-6 text-zinc-400">The demo replays precomputed predictions for synthetic scenarios. For non-commercial research and education only. Not clinically validated.</p>
      <div className="flex flex-wrap gap-x-7">
        <a className="inline-flex" href="https://juliamus1611.github.io/GlucoCareAI/" target="_blank" rel="noopener noreferrer">Interactive Demo</a>
        <a className="inline-flex" href="https://github.com/JuliaMus1611/GlucoCareAI" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </div>
    {/* NOWY KAFELEK */}

  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-10 backdrop-blur-sm hover:scale-[1.02] transition duration-300">

    <p className="hero-subtitle uppercase tracking-[0.3em] text-sm text-purple-300 mb-4">
      MRI Segmentation
    </p>

    <h3 className="text-4xl font-bold mb-4">
      Brain Tumor Segmentation
    </h3>

    <p className="text-gray-200 text-lg leading-relaxed">
      U-Net deep learning model for brain tumor segmentation on MRI slices.
      Built with PyTorch and deployed with Gradio.
    </p>
    <a
  href="https://huggingface.co/spaces/barabarafigofago/neuroaxis-brain-tumor-segmentation"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-flex px-6 py-3 bg-white text-black rounded-2xl font-semibold hover:scale-105 transition duration-300"
>
  Open App
</a>


  </div>
  
{/* NOWY KAFELEK */}
<div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-10 backdrop-blur-sm hover:scale-[1.02] transition duration-300">

  <p className="hero-subtitle uppercase tracking-[0.3em] text-sm text-cyan-300 mb-4">
    Alzheimer Detection
  </p>

  <h3 className="text-4xl font-bold mb-4">
    Brain MRI Alzheimer Detection
  </h3>

  <p className="text-gray-200 text-lg leading-relaxed">
    EfficientNet-B0 deep learning system for Alzheimer stage classification
    using brain MRI scans and PyTorch workflows.
  </p>
  <a
  href="https://huggingface.co/spaces/barabarafigofago/neuroaxis-brain-mri-alzheimer-detection"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-flex px-6 py-3 bg-white text-black rounded-2xl font-semibold hover:scale-105 transition duration-300"
>
  Open App
</a>

</div>
{/* NOWY KAFELEK */}
<div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 p-10 backdrop-blur-sm hover:scale-[1.02] transition duration-300">

  <p className="hero-subtitle uppercase tracking-[0.3em] text-sm text-emerald-300 mb-4">
    MRI Segmentation
  </p>

  <h3 className="text-4xl font-bold mb-4">
    MS Lesion Segmentation
  </h3>

  <p className="text-gray-200 text-lg leading-relaxed">
    Deep learning segmentation system for multiple sclerosis lesion
    detection using MRI FLAIR imaging and U-Net architectures.
  </p>
  <a
  href="https://huggingface.co/spaces/barabarafigofago/SM_SEGMENTATION"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-flex px-6 py-3 bg-white text-black rounded-2xl font-semibold hover:scale-105 transition duration-300"
>
  Open App
</a>

</div>
{/* NOWY KAFELEK */}
<div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 p-10 backdrop-blur-sm hover:scale-[1.02] transition duration-300">

  <p className="hero-subtitle uppercase trackin-[0.3em] text-sm text-fuchsia-300 mb-4">
    Chest X-ray AI
  </p>

  <h3 className="text-4xl font-bold mb-4">
    Pneumonia Detection
  </h3>

  <p className="text-gray-200 text-lg leading-relaxed">
    Deep learning chest X-ray classification system for pneumonia detection
    using convolutional neural networks and medical imaging workflows.
  </p>
  <a
  href="https://huggingface.co/spaces/barabarafigofago/chest-xray-classifier"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-flex px-6 py-3 bg-white text-black rounded-2xl font-semibold hover:scale-105 transition duration-300"
>
  Open App
</a>

</div>
{/* NOWY KAFELEK */}
<div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-orange-500/20 to-red-500/20 p-10 backdrop-blur-sm hover:scale-[1.02] transition duration-300">

  <p className="hero-subtitle uppercase tracking-[0.3em] text-sm text-orange-300 mb-4">
    Dermatology AI
  </p>

  <h3 className="text-4xl font-bold mb-4">
    ISIC Skin Lesion Classifier
  </h3>

  <p className="text-gray-200 text-lg leading-relaxed">
    EfficientNet-B3 deep learning model trained for multi-class skin lesion
    classification using dermatological imaging datasets.
  </p>
  <a
  href="https://huggingface.co/spaces/barabarafigofago/Skin-lesion-classifier"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-flex px-6 py-3 bg-white text-black rounded-2xl font-semibold hover:scale-105 transition duration-300"
>
  Open App
</a>

</div>
</div>
</section>
<section
  id="about"
  className="scroll-mt-32 mt-32 max-w-5xl mx-auto px-6 text-center"
>
  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-violet-500/10 to-emerald-500/20 p-8 backdrop-blur-sm transition duration-300 hover:scale-[1.01] sm:p-10 md:p-12">
    <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-cyan-500/20 blur-3xl" />
    <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

    <div className="relative">
      <p className="hero-subtitle uppercase tracking-[0.3em] text-sm text-cyan-400 mb-6">
        About Me
      </p>

      <h2 className="text-5xl md:text-6xl font-bold mb-10">
        About Me
      </h2>

      <div className="mx-auto max-w-3xl space-y-6 text-left text-lg leading-relaxed text-gray-300">
        <p>
          I hold a Master&apos;s degree in Biomedical Engineering and I am
          currently pursuing a Bachelor&apos;s degree in Nursing, combining
          engineering expertise with clinical knowledge.
        </p>

        <p>
          My professional experience includes working with{" "}
          <strong className="text-white">Stryker</strong> and{" "}
          <strong className="text-white">QIAGEN</strong>, where I specialized
          in medical device connectivity, software integration, and healthcare
          IT solutions.
        </p>

        <p>
          I am passionate about Machine Learning, Computer Vision, and Medical
          AI. My goal is to develop intelligent healthcare technologies that
          improve diagnostics, optimize clinical workflows, and enhance patient
          care.
        </p>

        <p>
          I enjoy turning complex medical challenges into practical AI
          solutions by combining data science, engineering, and healthcare
          expertise.
        </p>
      </div>
    </div>
  </div>
</section>
<section
  id="contact"
  className="scroll-mt-32 mt-32 max-w-5xl mx-auto px-6 pb-32 text-center"
>
  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/20 via-cyan-500/10 to-emerald-500/20 p-8 backdrop-blur-sm transition duration-300 hover:scale-[1.01] sm:p-10 md:p-12">
    <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet-500/20 blur-3xl" />
    <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />

    <div className="relative">
      <p className="hero-subtitle uppercase tracking-[0.3em] text-sm text-cyan-400 mb-6">
        Contact
      </p>

      <h2 className="text-5xl md:text-6xl font-bold mb-8">
        Let&apos;s Work Together
      </h2>

      <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
        Interested in medical AI, neurotechnology, machine learning systems
        or futuristic digital health projects? Let&apos;s connect.
      </p>

      <div className="flex flex-wrap gap-4 justify-center">
        <a
      href="tel:+48796041297"
      className="px-8 py-4 border border-gray-700 rounded-2xl hover:bg-white hover:text-black transition duration-300"
    >
      Call Me
    </a>

        <a
          href="mailto:julia.mus1611@gmail.com"
          className="px-8 py-4 border border-gray-700 rounded-2xl hover:bg-white hover:text-black transition duration-300"
        >
          Email Me
        </a>

        <a
          href="https://huggingface.co/barabarafigofago"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 border border-gray-700 rounded-2xl hover:bg-white hover:text-black transition duration-300"
        >
          Hugging Face
        </a>
      </div>
    </div>
  </div>
</section>
        </div>
      </main>
      <footer className="site-footer"><span>NEUROAXIS AI</span><span>ENGINEERING INTELLIGENCE FOR HEALTHCARE.</span><a href="#top">BACK TO TOP ↑</a></footer>
    </>
  );
}