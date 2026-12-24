import { SnapshotService } from "./snapshot-service";

export type GameKey = {
	key: string;
	code: string;
	repeat: boolean;
};

type GameSnapshot = {
	best: number;
};

export abstract class GameService<TSnapshot extends GameSnapshot> extends SnapshotService<TSnapshot> {
	private readonly onExit: (best: number) => void;

	protected constructor(snapshot: TSnapshot, onExit: (best: number) => void) {
		super(snapshot);
		this.onExit = onExit;
	}

	public handleKey(key: GameKey) {
		if (key.key === "Escape") {
			this.exit();
			return true;
		}

		return this.handlePlayKey(key);
	}

	public exit() {
		this.stop();
		this.onExit(this.snapshot.best);
	}

	protected abstract handlePlayKey(key: GameKey): boolean;
	protected abstract stop(): void;
}
