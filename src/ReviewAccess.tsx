import {useEffect, useState, type FormEvent, type ReactNode} from 'react';
import {CheckCircle2, Link2, LockKeyhole, MessageSquare, ShieldCheck, XCircle} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from '@/components/ui/dialog';
import {toast} from 'sonner';
import './review-access.css';

export type SourceId = 'yandex' | 'google' | '2gis';
export type Access = 'public' | 'admin';
export const sourceNames: Record<SourceId, string> = {yandex: 'Яндекс Карты', google: 'Google Карты', '2gis': '2ГИС'};
type Logo = (id: SourceId) => ReactNode;

export function AccessBadge({admin}: {admin: boolean}) {
  return <span className={`access-badge ${admin ? 'access-admin' : 'access-public'}`}>
    {admin ? <ShieldCheck size={14}/> : <LockKeyhole size={13}/>}
    {admin ? 'Управление отзывами' : 'Просмотр отзывов'}
  </span>;
}

export function ReviewAccessBanner({sources, onConnect, logo}: {sources: SourceId[]; onConnect: (id: SourceId) => void; logo: Logo}) {
  if (!sources.length) return null;
  return <section className="review-access-banner" aria-label="Доступ к ответам">
    <span className="review-access-icon"><MessageSquare size={22}/></span>
    <div><h2>Следующий шаг: отвечайте клиентам</h2>
      <p>Отзывы с этих площадок загружены по публичным ссылкам. Читать их уже можно. Для ответов подключите аккаунт с правами администратора.</p>
      <div className="review-access-platforms">{sources.map(id => <Button variant="outline" key={id} onClick={() => onConnect(id)} aria-label={`Подключить аккаунт ${sourceNames[id]}`}>
        {logo(id)}{sourceNames[id]}<Link2 size={14}/>
      </Button>)}</div>
    </div>
  </section>;
}

type AccountDialogsProps = {
  prompt: SourceId | null; connecting: SourceId | null;
  onClosePrompt: () => void; onCloseConnection: () => void;
  onContinue: (id: SourceId) => void; onConnected: (id: SourceId) => void;
  logo: Logo;
};

export function AccountDialogs({prompt, connecting, onClosePrompt, onCloseConnection, onContinue, onConnected, logo}: AccountDialogsProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {setFailed(false)}, [connecting]);
  return <>
    <Dialog open={prompt !== null} onOpenChange={open => {if (!open) onClosePrompt()}}>
      <DialogContent className="account-access-dialog">
        <DialogHeader>
          <div className="account-dialog-logo">{prompt && logo(prompt)}</div>
          <DialogTitle>Подключите площадку, чтобы отвечать</DialogTitle>
          <DialogDescription>Отзывы с площадки «{prompt && sourceNames[prompt]}» уже доступны для просмотра. Чтобы отправлять ответы из Отзывов ПРО, подключите аккаунт этой площадки с правами администратора компании.</DialogDescription>
        </DialogHeader>
        <div className="access-comparison"><div><CheckCircle2 size={17}/><span>Читать отзывы<small>Уже доступно по публичной ссылке</small></span></div><div><LockKeyhole size={17}/><span>Отвечать на отзывы<small>Нужно подключить аккаунт площадки</small></span></div></div>
        <div className="account-dialog-actions"><Button variant="outline" onClick={onClosePrompt}>Пока только смотреть</Button><Button onClick={() => {if (prompt) onContinue(prompt)}}>Подключить</Button></div>
      </DialogContent>
    </Dialog>
    <Dialog open={connecting !== null} onOpenChange={open => {if (!open) onCloseConnection()}}>
      <DialogContent className="account-access-dialog">
        <DialogHeader>
          <div className="account-dialog-logo">{connecting && logo(connecting)}</div>
          <DialogTitle>{failed ? 'Не удалось подключить аккаунт' : `Подключение аккаунта ${connecting ? sourceNames[connecting] : ''}`}</DialogTitle>
          <DialogDescription>{failed ? 'Доступ к управлению отзывами не подтверждён. Просмотр отзывов по ссылке остаётся доступен.' : 'Используйте аккаунт, у которого есть права администратора карточки компании. После подключения вы сможете отвечать на отзывы этой площадки.'}</DialogDescription>
        </DialogHeader>
        <div className={`account-flow-handoff ${failed ? 'is-error' : ''}`} role={failed ? 'alert' : undefined}>
          {failed ? <XCircle size={25}/> : <ShieldCheck size={25}/>}
          <div><strong>{failed ? 'Ответы пока недоступны' : 'Текущий процесс подключения площадки'}</strong><p>{failed ? 'Проверьте права на компанию или попробуйте другой аккаунт.' : 'В рабочем кабинете здесь продолжается существующий процесс подключения аккаунта. Его экраны остаются прежними.'}</p></div>
        </div>
        <div className="account-dialog-actions"><Button variant="outline" onClick={onCloseConnection}>Отмена</Button><Button onClick={() => {if (connecting) onConnected(connecting)}}>{failed ? 'Повторить подключение в демо' : 'Завершить подключение в демо'}</Button></div>
        <div className="account-demo-note"><span>Демо: авторизация на стороне площадки пропущена.</span>{!failed && <button onClick={() => setFailed(true)}>Показать отказ в доступе</button>}</div>
      </DialogContent>
    </Dialog>
  </>;
}

const sampleReviews = [
  {author: 'Мария К.', text: 'Прекрасная кофейня! Очень уютно, вкусный кофе и внимательные ребята. Теперь это наше любимое место в районе.', rating: 5},
  {author: 'Алексей П.', text: 'Зашли на завтрак. Понравились сырники и атмосфера. Кофе отличный, но заказ пришлось немного подождать.', rating: 4},
  {author: 'Дмитрий', text: 'Быстро, вкусно и с улыбкой. Спасибо команде за хорошее начало дня!', rating: 5},
];

export function ReviewList({ready, admins, query, onRequestAccess, activeReply, onReplyChange, logo}: {
  ready: SourceId[]; admins: SourceId[]; query: string;
  onRequestAccess: (source: SourceId, review: number) => void;
  activeReply: number | null; onReplyChange: (id: number | null) => void; logo: Logo;
}) {
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [replies, setReplies] = useState<Record<number, string>>({});
  const visible = sampleReviews.map((review, id) => ({...review, id, source: ready[id % ready.length]}))
    .filter(review => `${review.author} ${review.text}`.toLowerCase().includes(query.toLowerCase()));
  const send = (event: FormEvent, id: number, source: SourceId) => {
    event.preventDefault();
    if (!admins.includes(source)) {onRequestAccess(source, id); return;}
    const text = drafts[id]?.trim();
    if (!text) return;
    setReplies(value => ({...value, [id]: text}));
    onReplyChange(null);
    toast.success('Демонстрационный ответ сохранён', {description: 'На площадку ничего не отправлено.'});
  };
  return <div className="review-list">{visible.length === 0 ? <p className="review-search-empty">Отзывы не найдены. Попробуйте другое слово или имя.</p> : visible.map(review => {
    const admin = admins.includes(review.source);
    return <article className="review-card" key={`${review.source}-${review.id}`} aria-label={`Отзыв ${review.author} — ${sourceNames[review.source]}`}>
      <span className="avatar">{review.author.slice(0, 1)}</span><div className="review-card-body">
        <div className="review-top"><strong>{review.author}</strong><span>Сегодня</span></div>
        <span className="stars">{'★'.repeat(review.rating)}<span className="dim-star">{'★'.repeat(5 - review.rating)}</span></span>
        <p>{review.text}</p>
        <div className="review-capability"><span>{logo(review.source)}{sourceNames[review.source]}</span><AccessBadge admin={admin}/></div>
        {replies[review.id] ? <div className="company-demo-reply"><strong>Ответ компании · демо</strong><p>{replies[review.id]}</p></div>
          : <div className="review-reply-action"><button onClick={() => admin ? onReplyChange(review.id) : onRequestAccess(review.source, review.id)}>Ответить</button>{!admin && <span>Нужен доступ администратора</span>}</div>}
        {activeReply === review.id && admin && !replies[review.id] && <form className="review-reply-form" onSubmit={event => send(event, review.id, review.source)}>
          <label htmlFor={`reply-${review.id}`}>Ответ от имени компании</label>
          <textarea id={`reply-${review.id}`} value={drafts[review.id] || ''} onChange={event => setDrafts(value => ({...value, [review.id]: event.target.value}))} placeholder="Напишите ответ клиенту" rows={4} required/>
          <div><Button variant="ghost" type="button" onClick={() => onReplyChange(null)}>Отмена</Button><Button disabled={!drafts[review.id]?.trim()} type="submit">Отправить ответ в демо</Button></div>
        </form>}
      </div>
    </article>;
  })}</div>;
}
