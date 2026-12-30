
import AppPreview from "../components/landing/AppPreview"
import CtaBand from "../components/landing/CtaBand"
import FeatureSection from "../components/landing/FeatureSection"
import HeroSection from "../components/landing/HeroSection"
import LandingFooter from "../components/landing/LandingFooter"
import LandingHeader from "../components/landing/LandingHeader"
import StepSection from "../components/landing/StepSection"
export default function LandingPage() {
    return (
        <>
            <LandingHeader />
            <main>
                <HeroSection />
                <FeatureSection />
                <StepSection />
                <CtaBand />
            </main>
            <LandingFooter />
        </>
    )
}