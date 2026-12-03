import {useState, type MouseEvent} from 'react';
import {LogIn, MapPin, BarChart3, LayoutGrid, Search, Settings, Check} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {routeTitles, viewPath, type View} from './routes';
import './catalog.css';

const cases = [
  {
    id: 'auth', category: 'Доступ', icon: LogIn, title: 'Единый вход и регистрация',
    description: 'От первого входа до подтверждения почты и нового кабинета.',
    view: 'login' as View, label: 'Начать со входа',
    screens: ['login', 'register', 'verify', 'forgot'] as View[],
    tags: ['Вход через 2ГИС', 'Письма', 'Ошибки'],
  },
  {
    id: 'sources', category: 'Кабинет', icon: MapPin, title: 'Подключение площадок',
    description: 'Добавление компании с Яндекс Карт, Google Карт и 2ГИС. Загрузка и повторная попытка.',
    view: 'sources' as View, label: 'Открыть площадки',
    screens: ['sources', 'analytics'] as View[],
    tags: ['Инструкция', 'Загрузка', 'Пустые состояния'],
  },
  {
    id: 'reviews', category: 'Кабинет', icon: BarChart3, title: 'Отзывы и аналитика',
    description: 'Просмотр отзывов по ссылке, подключение аккаунта площадки и ответы от имени компании.',
    view: 'analytics' as View, label: 'Открыть кабинет',
    screens: ['analytics', 'reviews'] as View[],
    tags: ['Просмотр', 'Ответы', 'Доступ администратора'],
  },
];

export default function Catalog({onNavigate}: {onNavigate: (view: View) => void}) {
  const [category, setCategory] = useState('Все');
  const [query, setQuery] = useState('');
  const filtered = cases.filter(item => (category === 'Все' || item.category === category)
    && `${item.title} ${item.description} ${item.tags.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  const follow = (event: MouseEvent<HTMLAnchorElement>, view: View) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(view);
  };
  const href = (view: View) => viewPath(view, import.meta.env.BASE_URL);
  return <div className="catalog-page">
    <header className="catalog-header">
      <a href={href('catalog')} onClick={event => follow(event, 'catalog')} className="brand" aria-label="Отзывы ПРО — каталог UX">
        <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt=""/><span>Отзывы <b>ПРО</b></span>
      </a>
      <span className="catalog-header-label">Пространство UX</span>
    </header>
    <main className="catalog-main">
      <section className="catalog-intro">
        <span className="catalog-eyebrow"><LayoutGrid size={16}/>КАТАЛОГ ПРОТОТИПОВ</span>
        <h1>Пробуем. Обсуждаем.<br/><em>Делаем удобнее.</em></h1>
        <p>Пользовательские пути Отзывов ПРО в одном месте.<br className="catalog-desktop-break"/> Выберите сценарий и пройдите его как в настоящем кабинете.</p>
        <div className="catalog-meta"><span><Check size={15}/>Кликабельные экраны</span><span><Check size={15}/>Десктоп и мобильная версия</span></div>
      </section>
      <section className="catalog-library" aria-label="UX-сценарии">
        <div className="catalog-toolbar">
          <div className="catalog-categories" role="group" aria-label="Категории">
            {['Все', 'Доступ', 'Кабинет', 'Настройки'].map(name => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
          </div>
          <div className="catalog-search"><Search size={17}/><Input aria-label="Найти сценарий" placeholder="Найти сценарий" value={query} onChange={event => setQuery(event.target.value)}/></div>
        </div>
        <div className="catalog-section-heading"><h2>{category === 'Все' ? 'Все сценарии' : category}</h2><span>{filtered.length} {filtered.length === 1 ? 'сценарий' : 'сценария'}</span></div>
        {filtered.length > 0 ? <div className="catalog-grid">{filtered.map(item => <article className={`catalog-card catalog-card-${item.id}`} key={item.id}>
          <div className="catalog-card-top"><span className="catalog-card-icon"><item.icon size={25}/></span><span className="catalog-category">{item.category}</span></div>
          <h3><a href={href(item.view)} onClick={event => follow(event, item.view)}>{item.title}</a></h3>
          <p>{item.description}</p>
          <div className="catalog-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="catalog-screen-links" aria-label={`Экраны: ${item.title}`}>{item.screens.map(view => <a key={view} href={href(view)} onClick={event => follow(event, view)}>{routeTitles[view]}</a>)}</div>
          <Button variant={item.id === 'auth' ? 'default' : 'outline'} asChild><a href={href(item.view)} onClick={event => follow(event, item.view)}>{item.label}</a></Button>
        </article>)}</div> : <div className="catalog-empty"><Settings size={30}/><h3>{query ? 'Сценарий не найден' : 'Здесь появятся настройки'}</h3><p>{query ? 'Попробуйте другое название или выберите другую категорию.' : 'Будущие UX-наработки добавим в эту категорию.'}</p><Button variant="outline" onClick={() => {setQuery(''); setCategory('Все');}}>Все сценарии</Button></div>}
      </section>
      <aside className="catalog-hint"><LayoutGrid size={20}/><p>Внутри прототипа кнопка «Каталог» в нижней панели вернёт вас сюда. «Сценарии» открывают состояния текущего пути.</p></aside>
    </main>
    <footer className="catalog-footer"><span>Отзывы ПРО · UX-прототипы</span><span>Демонстрационные данные</span></footer>
  </div>;
}
