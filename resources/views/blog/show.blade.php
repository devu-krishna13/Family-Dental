<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{ $article['title'] }} | Family Dental Clinic</title>
<meta name="description" content="{{ $article['excerpt'] }}">
<link rel="canonical" href="{{ url()->current() }}">
<meta property="og:title" content="{{ $article['title'] }} | Family Dental Clinic">
<meta property="og:description" content="{{ $article['excerpt'] }}">
<meta property="og:url" content="{{ url()->current() }}">
<meta property="og:type" content="article">
<meta property="og:image" content="{{ !empty($article['image']) ? $article['image'] : url('/share-image.png') }}">
@include('partials.brand-head-icons')
@include('partials.dentist-schema')
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300..700&amp;family=Anek+Malayalam:wght@400..500&amp;display=swap">
<link rel="stylesheet" href="{{ asset('css/site.css') }}">
<style>
.article-prose { font-size: 19px; line-height: 1.7; color: #2C3A31; display: flex; flex-direction: column; gap: 22px; }
.article-prose h2 { margin: 28px 0 0; font-size: clamp(26px, 2.6vw, 34px); line-height: 1.2; font-weight: 400; letter-spacing: -0.025em; color: #17231C; }
.article-prose h3 { margin: 20px 0 0; font-size: 22px; line-height: 1.3; font-weight: 500; color: #17231C; }
.article-prose p { margin: 0; }
.article-prose ul, .article-prose ol { margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 8px; }
.article-prose a { color: #1E3B2E; text-underline-offset: 4px; }
.article-prose img { max-width: 100%; height: auto; border-radius: 3px; }
.article-prose blockquote { margin: 8px 0; padding-left: 20px; border-left: 2px solid #1E3B2E; color: #4C5A51; }
</style>
</head>
<body>
<div style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; background: #ffffff; color: #17231C">
@include('partials.brand-navigation')
<main>
<article>
<header style="box-sizing: border-box; padding: clamp(40px, 5vw, 72px) clamp(22px, 5vw, 72px) 0">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; gap: 40px clamp(32px, 6vw, 88px)">
<div style="flex: 1.2 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 22px">
    <nav aria-label="You are here" style="font-size: 16px"><a href="{{ route('blog.index') }}" style="color: #1E3B2E; text-underline-offset: 5px; text-decoration-thickness: 1px">Blog</a><span style="color: #4C5A51">, {{ $article['category'] ?? 'Dental Care' }}</span></nav>
    <h1 style="margin: 0; font-size: clamp(40px, 4.7vw, 68px); line-height: 1.04; font-weight: 400; letter-spacing: -0.035em; text-wrap: balance">{{ $article['title'] }}</h1>
    @if(!empty($article['excerpt']))
    <p style="margin: 0; font-size: 21px; line-height: 1.6; color: #4C5A51; max-width: 44ch">{{ $article['excerpt'] }}</p>
    @endif
    <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #4C5A51">By Family Dental Clinic · {{ $article['date'] ?? '' }}{{ !empty($article['read_time']) ? ' · ' . $article['read_time'] : '' }}</p>
</div>
@if(!empty($article['image']))
<div style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; background: #EEF2EC; border-top-left-radius: clamp(60px, 9vw, 120px); overflow: hidden; aspect-ratio: 4 / 3;">
    <img src="{{ $article['image'] }}" alt="{{ $article['title'] }}" style="display: block; width: 100%; height: 100%; object-fit: cover;">
</div>
@endif
</div>
</header>

<section style="background: #ffffff; color: #17231C; box-sizing: border-box; padding: clamp(44px, 6vw, 88px) clamp(22px, 5vw, 72px)">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px">
<div style="display: flex; flex-wrap: wrap; gap: 40px clamp(40px, 7vw, 104px); align-items: flex-start">
<div style="flex: 0 1 240px; min-width: 0">
    <nav aria-label="Share this article" style="border-top: 1px solid #C9D2CA; padding-top: 22px">
        <p style="margin: 0 0 10px; font-size: 18px; font-weight: 500">Share this article</p>
        <a href="https://wa.me/?text={{ urlencode(url()->current()) }}" target="_blank" rel="noopener noreferrer" style="display: block; padding: 9px 0; font-size: 17px; line-height: 1.45; color: #1E3B2E; text-underline-offset: 5px; text-decoration-thickness: 1px">WhatsApp</a>
        <a href="https://twitter.com/intent/tweet?url={{ urlencode(url()->current()) }}" target="_blank" rel="noopener noreferrer" style="display: block; padding: 9px 0; font-size: 17px; line-height: 1.45; color: #1E3B2E; text-underline-offset: 5px; text-decoration-thickness: 1px">Twitter</a>
        <a href="https://www.facebook.com/sharer/sharer.php?u={{ urlencode(url()->current()) }}" target="_blank" rel="noopener noreferrer" style="display: block; padding: 9px 0; font-size: 17px; line-height: 1.45; color: #1E3B2E; text-underline-offset: 5px; text-decoration-thickness: 1px">Facebook</a>
    </nav>
</div>
<div style="flex: 1 1 460px; min-width: 0">
    <div class="article-prose">
        {!! $article['content'] !!}
        <aside style="margin: 16px 0; background: #EEF2EC; padding: clamp(26px, 4vw, 44px); display: flex; flex-direction: column; gap: 18px">
            <p style="margin: 0; font-size: 25px; line-height: 1.3; letter-spacing: -0.02em; color: #17231C">Need a consultation?</p>
            <p style="margin: 0; font-size: 18px; line-height: 1.6; color: #4C5A51; max-width: 54ch">Speak directly with Dr. Farhana (BDS) at Family Dental Clinic, Kanjippuzha Pallimukk.</p>
            <a href="https://wa.me/917012761098?text={{ urlencode('Hello Dr. Farhana, I read your article on ' . $article['title'] . ' and would like to book a consultation.') }}" target="_blank" rel="noopener noreferrer" style="align-self: flex-start; background: #1E3B2E; color: #ffffff; text-decoration: none; font-size: 17px; font-weight: 500; padding: 17px 28px; border-radius: 3px">Chat on WhatsApp</a>
        </aside>
    </div>
</div>
</div>
</div>
</section>
</article>

@if(count($related) > 0)
<section style="background: #ffffff; color: #17231C; box-sizing: border-box; padding: clamp(42px, 9vw, 136px) clamp(22px, 5vw, 72px)">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 4px 40px"><h2 style="margin: 0; font-size: clamp(30px, 3.3vw, 44px); line-height: 1.14; font-weight: 400; letter-spacing: -0.025em; text-wrap: balance">Read next</h2><a href="{{ route('blog.index') }}" style="align-self: flex-start; color: #1E3B2E; font-size: 17px; font-weight: 500; text-underline-offset: 6px; text-decoration-thickness: 1px; padding: 12px 0">All articles</a></div>
<div style="display: flex; flex-wrap: wrap; gap: 24px 40px">
    @foreach($related as $post)
    <a class="row" href="{{ route('blog.show', $post['slug']) }}" style="flex: 1 1 300px; min-width: 0; color: #17231C; text-decoration: none; display: flex; align-items: center; gap: 20px">
        <div style="flex: 0 0 112px; height: 88px; box-sizing: border-box; background: #EEF2EC; overflow: hidden; display: flex; align-items: center; justify-content: center;">
            @if(!empty($post['image']))
                <img src="{{ $post['image'] }}" alt="{{ $post['title'] }}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; display: block;">
            @else
                <div style="padding: 14px 10px; width: 100%;">
                    <svg viewBox="0 0 200 156" role="img" aria-label="{{ $post['category'] ?? 'Dental article' }}" style="display: block; width: 100%;" fill="none" stroke="#1E3B2E" stroke-width="1.8" stroke-linejoin="round"><rect x="36" y="26" width="128" height="112" rx="8" fill="#fff"/><path d="M36 54H164M66 16V36M134 16V36" stroke-linecap="round"/><rect x="50" y="66" width="13" height="13" rx="3" fill="#C8B18F"/><rect x="71" y="66" width="13" height="13" rx="3" fill="#C8B18F"/></svg>
                </div>
            @endif
        </div>
        <div style="min-width: 0"><p style="margin: 0; font-size: 15px; color: #4C5A51">{{ $post['category'] ?? 'Dental Care' }}</p><h3 style="margin: 4px 0 0; font-size: 20px; font-weight: 500; letter-spacing: -0.015em; line-height: 1.3">{{ $post['title'] }}</h3></div>
    </a>
    @endforeach
</div>
</div>
</section>
@endif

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
