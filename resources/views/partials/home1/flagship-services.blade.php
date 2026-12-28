<section class="services" id="smile-services">
    <div class="container">
        <div class="section-header">
            <h2>Four Ways to <span class="serif-italic">Transform Your Smile</span></h2>
            <p>Explore cosmetic and implant care with Dr. Farhana (BDS), welcoming patients from Kayamkulam, Oachira and Karunagappally.</p>
        </div>
        <div class="revamp-grid reference-service-grid">
            @foreach([
                ['smile-corrections', 'Smile Corrections', 'Illustrative portrait of a woman with a bright natural smile', 'Plan a smile that feels like you. Discuss tooth shape, spacing and colour, with treatment options tailored to your teeth and oral health.'],
                ['veneers', 'Dental Veneers', 'Dental veneers illustration and a veneer being matched to a smile', 'Explore options for changing the appearance of chipped, discoloured or uneven teeth. Discuss suitability, tooth preparation and ongoing care.'],
                ['aligners', 'Clear Aligners', 'Hand holding a transparent clear aligner', 'Explore discreet, removable teeth straightening. An assessment helps determine suitability, expected treatment time and review visits.'],
                ['implants', 'Dental Implants', 'Dental model showing an implant and replacement crown', 'Discuss replacing missing teeth with implant-supported restorations. Planning considers gum health, bone support and your individual needs.']
            ] as $index => [$slug, $title, $imageAlt, $description])
                <article class="service-card reference-service-card">
                    <h3>{{ $title }}</h3>
                    <div class="reference-card-oval">
                        <img class="treatment-card-image treatment-card-image--{{ $slug }}" src="{{ asset('images/treatments/' . $slug . (in_array($slug, ['smile-corrections', 'veneers']) ? '.png' : '.jpg')) }}?v={{ filemtime(public_path('images/treatments/' . $slug . (in_array($slug, ['smile-corrections', 'veneers']) ? '.png' : '.jpg'))) }}" alt="{{ $imageAlt }}" width="960" height="540" loading="lazy" decoding="async">
                    </div>
                    <p>{{ $description }}</p>
                    <a class="revamp-link" href="{{ url('/services') }}#{{ $slug }}">Explore {{ $title }} <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
                </article>
            @endforeach
        </div>
        <div class="services-explore-cta">
            <a class="btn btn-primary" href="{{ url('/services') }}">Explore All Services</a>
        </div>
    </div>
</section>
