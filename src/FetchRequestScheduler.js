export class FetchRequestScheduler {

  constructor() {
    this.running = new Map();
  }

  run(id, task) {
    if (this.running.has(id)) {
      const oldController = this.running.get(id);
      oldController.abort();
    }
    const controller = new AbortController();
    this.running.set(id, controller);

    const taskPromise = task(controller.signal).finally(() => {
      if (this.running.get(id) === controller) {
        this.running.delete(id);
      }
    });
    return taskPromise;
  }

  dispose() {
    this.running.forEach((controller) => controller.abort())
    this.running.clear();
  }

}
