<section class="brand-section brand-section--pale" id="booking">
    <div class="container booking-split">
        <div>
            <h2>Book a visit</h2>
            <p id="booking-note">Tell us what you need and we will reply on WhatsApp with an appointment time, in English or Malayalam.</p>
            <p>Prefer to call? <a href="tel:+917012761098" class="text-link">70127 61098</a></p>
        </div>

        <form id="smile-booking-form" aria-describedby="booking-note" action="https://wa.me/917012761098" method="get">
            <div class="underline-form-grid">
                <div class="underline-field">
                    <label for="booking-name">Name</label>
                    <input id="booking-name" name="name" autocomplete="name" maxlength="100" required>
                </div>
                <div class="underline-field">
                    <label for="booking-town">Your town or country</label>
                    <input id="booking-town" name="town" maxlength="120" required>
                </div>
                <div class="underline-field">
                    <label for="booking-treatment">Treatment</label>
                    <select id="booking-treatment" name="treatment" required>
                        @php $defaultTreatment = $selectedTreatment ?? 'Clear aligners'; @endphp
                        @foreach(['Clear aligners', 'Implants', 'Veneers', 'Tooth pain', 'Visiting Kerala', 'Something else'] as $option)
                            <option value="{{ $option }}" {{ $defaultTreatment === $option ? 'selected' : '' }}>{{ $option }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="underline-field">
                    <label for="booking-message">Message (optional)</label>
                    <input id="booking-message" name="message" maxlength="300">
                </div>
            </div>
            <button type="submit" class="btn btn-primary">Continue on WhatsApp</button>
        </form>
    </div>
</section>
