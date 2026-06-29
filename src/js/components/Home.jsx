import React, { useState } from "react";

const Home = () => {
	const [task, setTask] = useState("");
	const [tasks, setTasks] = useState([]);

	const handleKeyDown = (event) => {
		if (event.key === "Enter" && task.trim() !== "") {
			setTasks([...tasks, task.trim()]);
			setTask("");
		}
	};

	const removeTask = (indexToDelete) => {
		setTasks(tasks.filter((_, index) => index !== indexToDelete));
	};

	return (
		<div className="todo-app">
			<div className="todo-card">
				<h1>Lista de tareas</h1>
				<input
					type="text"
					className="todo-input"
					placeholder="Escribe una tarea"
					value={task}
					onChange={(event) => setTask(event.target.value)}
					onKeyDown={handleKeyDown}
				/>
				<ul className="todo-list">
					{tasks.length === 0 ? (
						<li className="todo-empty">No hay tareas, añadir tareas</li>
					) : (
						tasks.map((item, index) => (
							<li key={`${item}-${index}`} className="todo-item">
								<span className="todo-text">{item}</span>
								<button
									type="button"
									className="todo-delete"
									aria-label={`Eliminar ${item}`}
									onClick={() => removeTask(index)}
								>
									×
								</button>
							</li>
						))
					)}
				</ul>
			</div>
		</div>
	);
};

export default Home;