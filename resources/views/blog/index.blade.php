<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dental Blog: Aligners, Implants and Veneers Explained | Family Dental Clinic</title>
<meta name="description" content="Articles on clear aligners, implants, veneers and everyday dental care from Family Dental Clinic, Alappuzha.">
<link rel="canonical" href="https://familydentalcare.in/blog">
<meta property="og:title" content="Dental Blog: Aligners, Implants and Veneers Explained | Family Dental Clinic">
<meta property="og:description" content="Articles on clear aligners, implants, veneers and everyday dental care from Family Dental Clinic, Alappuzha.">
<meta property="og:url" content="https://familydentalcare.in/blog">
<meta property="og:type" content="website">
<meta property="og:image" content="{{ url('/share-image.png') }}">
@include('partials.brand-head-icons')
@include('partials.dentist-schema')
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300..700&amp;family=Anek+Malayalam:wght@400..500&amp;display=swap">
<link rel="stylesheet" href="{{ asset('css/site.css') }}">
</head>
<body>
<div style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; background: #ffffff; color: #17231C">
@include('partials.brand-navigation')
<main>
<section style="background: #ffffff; color: #17231C; box-sizing: border-box; padding: clamp(40px, 5vw, 72px) clamp(22px, 5vw, 72px) clamp(56px, 8vw, 112px)">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 48px">
<h1 style="margin: 0; font-size: clamp(40px, 4.7vw, 68px); line-height: 1.04; font-weight: 400; letter-spacing: -0.035em; text-wrap: balance">Blog</h1>

@if($articles->count() > 0)
    @php
        $featured = $articles->first();
        $rest = $articles->slice(1);
    @endphp

    @if($featured && $articles->currentPage() === 1)
    <a class="row" href="{{ route('blog.show', $featured['slug']) }}" style="color: #17231C; text-decoration: none; display: flex; flex-wrap: wrap; align-items: center; gap: 32px clamp(32px, 6vw, 80px)">
        <div style="flex: 1 1 360px; min-width: 0; background: #EEF2EC; border-top-left-radius: clamp(60px, 9vw, 120px); overflow: hidden; aspect-ratio: 4 / 3; display: flex; align-items: center; justify-content: center;">
            @if(!empty($featured['image']))
                <img src="{{ $featured['image'] }}" alt="{{ $featured['title'] }}" style="width: 100%; height: 100%; object-fit: cover; display: block;">
            @else
                <div style="padding: clamp(28px, 5vw, 64px); width: 100%;">
                    <svg viewBox="0 0 200 156" role="img" aria-label="{{ $featured['category'] ?? 'Dental article' }}" style="display: block; width: 100%;" fill="none" stroke="#1E3B2E" stroke-width="1.8" stroke-linejoin="round"><rect x="36" y="26" width="128" height="112" rx="8" fill="#fff"/><path d="M36 54H164M66 16V36M134 16V36" stroke-linecap="round"/><rect x="50" y="66" width="13" height="13" rx="3" fill="#C8B18F"/><rect x="71" y="66" width="13" height="13" rx="3" fill="#C8B18F"/><rect x="92" y="66" width="13" height="13" rx="3" fill="#C8B18F"/><rect x="113" y="66" width="13" height="13" rx="3" fill="#fff"/><rect x="134" y="66" width="13" height="13" rx="3" fill="#fff"/></svg>
                </div>
            @endif
        </div>
        <div style="flex: 1.15 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 16px">
            <p style="margin: 0; font-size: 15px; color: #4C5A51">{{ $featured['category'] ?? 'Dental Care' }}@if(!empty($featured['date'])) · {{ $featured['date'] }}@endif</p>
            <h2 style="margin: 0; font-size: clamp(28px, 3vw, 40px); line-height: 1.14; font-weight: 400; letter-spacing: -0.025em; text-wrap: balance">{{ $featured['title'] }}</h2>
            <p style="margin: 0; font-size: 18px; line-height: 1.6; color: #4C5A51; max-width: 48ch">{{ $featured['excerpt'] }}</p>
            <span style="align-self: flex-start; color: #1E3B2E; font-size: 17px; font-weight: 500; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; padding-top: 6px">Read the article</span>
        </div>
    </a>
    @endif

    <div style="display: flex; flex-wrap: wrap; gap: 10px; padding-top: 8px; border-top: 1px solid #C9D2CA">
        @foreach($categories as $category)
            @php $isActive = ($selectedCategory == $category || (!$selectedCategory && $category == 'All')); @endphp
            <a href="{{ route('blog.index', ['category' => $category === 'All' ? null : $category]) }}"
               style="text-decoration: none; font-size: 15px; font-weight: 500; padding: 9px 18px; border-radius: 3px; border: 1px solid {{ $isActive ? '#1E3B2E' : '#C9D2CA' }}; background: {{ $isActive ? '#1E3B2E' : '#ffffff' }}; color: {{ $isActive ? '#ffffff' : '#17231C' }}">
                {{ $category }}
            </a>
        @endforeach
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 40px 28px">
        @foreach(($articles->currentPage() === 1 ? $rest : $articles) as $article)
        <a class="row" href="{{ route('blog.show', $article['slug']) }}" style="color: #17231C; text-decoration: none; display: flex; flex-direction: column; min-width: 0">
            <div style="background: #EEF2EC; aspect-ratio: 16 / 10; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                @if(!empty($article['image']))
                    <img src="{{ $article['image'] }}" alt="{{ $article['title'] }}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; display: block;">
                @else
                    <div style="padding: 20px; width: 65%;">
                        <svg viewBox="0 0 200 156" role="img" aria-label="{{ $article['category'] ?? 'Dental article' }}" style="display: block; width: 100%;" fill="none" stroke="#1E3B2E" stroke-width="1.8" stroke-linejoin="round"><rect x="36" y="26" width="128" height="112" rx="8" fill="#fff"/><path d="M36 54H164M66 16V36M134 16V36" stroke-linecap="round"/><rect x="50" y="66" width="13" height="13" rx="3" fill="#C8B18F"/><rect x="71" y="66" width="13" height="13" rx="3" fill="#C8B18F"/><rect x="92" y="66" width="13" height="13" rx="3" fill="#C8B18F"/></svg>
                    </div>
                @endif
            </div>
            <p style="margin: 18px 0 0; font-size: 15px; color: #4C5A51">{{ $article['category'] ?? 'Dental Care' }}@if(!empty($article['date'])) · {{ $article['date'] }}@endif</p>
            <h3 style="margin: 6px 0 0; font-size: 22px; font-weight: 500; letter-spacing: -0.015em; line-height: 1.3">{{ $article['title'] }}</h3>
            <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.55; color: #4C5A51">{{ $article['excerpt'] }}</p>
        </a>
        @endforeach
    </div>

    @if($articles->lastPage() > 1)
    <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; padding-top: 16px">
        @if($articles->currentPage() > 1)
            <a href="{{ $articles->previousPageUrl() }}" style="text-decoration: none; font-size: 15px; font-weight: 500; padding: 9px 18px; border-radius: 3px; border: 1px solid #C9D2CA; color: #17231C">Previous</a>
        @endif
        @for($page = 1; $page <= $articles->lastPage(); $page++)
            <a href="{{ $articles->url($page) }}" style="text-decoration: none; font-size: 15px; font-weight: 500; padding: 9px 16px; border-radius: 3px; border: 1px solid {{ $page === $articles->currentPage() ? '#1E3B2E' : '#C9D2CA' }}; background: {{ $page === $articles->currentPage() ? '#1E3B2E' : '#ffffff' }}; color: {{ $page === $articles->currentPage() ? '#ffffff' : '#17231C' }}">{{ $page }}</a>
        @endfor
        @if($articles->hasMorePages())
            <a href="{{ $articles->nextPageUrl() }}" style="text-decoration: none; font-size: 15px; font-weight: 500; padding: 9px 18px; border-radius: 3px; border: 1px solid #C9D2CA; color: #17231C">Next</a>
        @endif
    </div>
    @endif
@else
    <p style="margin: 0; font-size: 18px; color: #4C5A51">No articles found in this category.</p>
@endif

</div>
</section>
<div id="visit"><div data-component="Enquire" data-topic="Clear aligners"></div></div>
</main>
@include('partials.brand-footer')
</div>
<script src="{{ asset('js/site/vendor/htm-preact.js') }}"></script>
<script src="{{ asset('js/site/site.js') }}"></script>
<script src="{{ asset('js/site/components/Enquire.js') }}"></script>
<script src="{{ asset('js/site/main.js') }}"></script>
</body>
</html>
