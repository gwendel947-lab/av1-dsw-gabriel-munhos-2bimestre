const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const getTasks = async (req, res) => {
  const tasks = await prisma.task.findMany();

  res.json(tasks);
};

const createTask = async (req, res) => {
  const { title, description } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      description
    }
  });

  res.json(task);
};

const updateTask = async (req, res) => {
  const { id } = req.params;

  const { title, description, completed } = req.body;

  const task = await prisma.task.update({
    where: {
      id: Number(id)
    },
    data: {
      title,
      description,
      completed
    }
  });

  res.json(task);
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  await prisma.task.delete({
    where: {
      id: Number(id)
    }
  });

  res.json({
    message: "Tarefa deletada"
  });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};