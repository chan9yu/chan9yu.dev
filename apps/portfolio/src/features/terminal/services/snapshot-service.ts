export abstract class SnapshotService<TSnapshot extends object> {
	protected snapshot: TSnapshot;
	private readonly listeners = new Set<() => void>();

	protected constructor(snapshot: TSnapshot) {
		this.snapshot = snapshot;
	}

	// useSyncExternalStore가 두 함수를 this 없이 부른다. 메서드로 바꾸면 this가 undefined가 된다.
	public readonly subscribe = (listener: () => void) => {
		this.listeners.add(listener);

		return () => {
			this.listeners.delete(listener);
		};
	};

	public readonly getSnapshot = () => this.snapshot;

	protected update(patch: Partial<TSnapshot>) {
		this.snapshot = { ...this.snapshot, ...patch };
		this.listeners.forEach((listener) => listener());
	}
}
