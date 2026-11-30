"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  category: string;
  note: string;
  done: boolean;
  createdAt: number;
};

const STORAGE_KEY = "yh-personal-workspace-v1";
const categories = ["개발", "학습", "개인", "기타"];

export default function PersonalWorkspace() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("개발");
  const [note, setNote] = useState("");
  const [filter, setFilter] = useState("전체");
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setTasks(parsed);
      }
    } catch {
      // 손상된 저장 데이터는 불러오지 않고 빈 목록으로 시작합니다.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, ready]);

  const visibleTasks = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return tasks.filter((task) => {
      const matchesFilter = filter === "전체" || (filter === "완료" ? task.done : !task.done);
      const matchesQuery = !normalized || `${task.title} ${task.note} ${task.category}`.toLocaleLowerCase().includes(normalized);
      return matchesFilter && matchesQuery;
    }).sort((a, b) => b.createdAt - a.createdAt);
  }, [tasks, filter, query]);

  const completed = tasks.filter((task) => task.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  function resetForm() {
    setTitle("");
    setCategory("개발");
    setNote("");
    setEditingId(null);
  }

  function submitTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    if (editingId) {
      setTasks((current) => current.map((task) =>
        task.id === editingId ? { ...task, title: cleanTitle, category, note: note.trim() } : task
      ));
    } else {
      const task: Task = {
        id: crypto.randomUUID(),
        title: cleanTitle,
        category,
        note: note.trim(),
        done: false,
        createdAt: Date.now(),
      };
      setTasks((current) => [task, ...current]);
    }
    resetForm();
  }

  function startEdit(task: Task) {
    setEditingId(task.id);
    setTitle(task.title);
    setCategory(task.category);
    setNote(task.note);
  }

  function deleteTask(id: string) {
    if (!window.confirm("이 작업을 삭제하시겠습니까?")) return;
    setTasks((current) => current.filter((task) => task.id !== id));
    if (editingId === id) resetForm();
  }

  return (
    <div className="workspace">
      <div className="workspace-stats">
        <div className="stat-box"><small>전체 작업</small><strong>{tasks.length}<i>개</i></strong></div>
        <div className="stat-box"><small>완료한 작업</small><strong>{completed}<i>개</i></strong></div>
        <div className="stat-box progress-stat"><small>전체 진행률</small><strong>{progress}<i>%</i></strong><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div>
      </div>

      <div className="workspace-grid">
        <form className="task-form" onSubmit={submitTask}>
          <div className="form-heading"><div><small>{editingId ? "EDIT TASK" : "NEW TASK"}</small><h3>{editingId ? "작업 수정" : "새 작업 추가"}</h3></div><span>＋</span></div>
          <label htmlFor="task-title">작업 이름</label>
          <input id="task-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={80} placeholder="예: Next.js 기능 정리하기" required />
          <label htmlFor="task-category">분류</label>
          <select id="task-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <label htmlFor="task-note">메모 <span>(선택)</span></label>
          <textarea id="task-note" value={note} onChange={(event) => setNote(event.target.value)} maxLength={300} rows={4} placeholder="작업에 필요한 내용이나 간단한 메모를 적어보세요." />
          <div className="form-buttons"><button className="save-task" type="submit">{editingId ? "수정 내용 저장" : "작업 추가"} <span>↗</span></button>{editingId && <button className="cancel-task" type="button" onClick={resetForm}>취소</button>}</div>
          <p className="local-note">이 브라우저에만 저장됩니다. 다른 기기와 동기화되지는 않습니다.</p>
        </form>

        <div className="task-panel">
          <div className="task-panel-head"><div><small>MY TASKS</small><h3>작업 목록 <span>{tasks.length}</span></h3></div><div className="filter-tabs">{["전체", "진행 중", "완료"].map((item) => <button type="button" key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
          <input className="task-search" aria-label="작업 검색" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="작업 이름, 메모, 분류 검색..." />
          <div className="task-list">
            {!ready && <p className="empty-state">작업을 불러오는 중입니다.</p>}
            {ready && visibleTasks.length === 0 && <div className="empty-state"><span>✳</span><strong>{tasks.length ? "검색 결과가 없습니다." : "아직 등록된 작업이 없습니다."}</strong><p>왼쪽에서 첫 번째 작업을 추가해 보세요.</p></div>}
            {visibleTasks.map((task) => (
              <article className={`task-item ${task.done ? "is-done" : ""}`} key={task.id}>
                <button className="task-check" type="button" aria-label={task.done ? "완료 취소" : "완료 표시"} onClick={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))}>{task.done ? "✓" : ""}</button>
                <div className="task-content"><div className="task-title-line"><strong>{task.title}</strong><span>{task.category}</span></div>{task.note && <p>{task.note}</p>}<small>{new Date(task.createdAt).toLocaleDateString("ko-KR")}</small></div>
                <div className="task-actions"><button type="button" onClick={() => startEdit(task)}>수정</button><button type="button" onClick={() => deleteTask(task.id)}>삭제</button></div>
              </article>
            ))}
          </div>
          {tasks.length > 0 && <div className="task-footer"><span>완료 {completed} / 전체 {tasks.length}</span><button type="button" onClick={() => { if (window.confirm("모든 작업을 삭제하시겠습니까?")) { setTasks([]); resetForm(); } }}>전체 비우기</button></div>}
        </div>
      </div>
    </div>
  );
}
