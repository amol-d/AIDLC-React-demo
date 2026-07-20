/**
 * Maps a transport DTO (`Response`) into a domain entity (`Model`),
 * producing non-null values from nullable wire fields. Mirrors the
 * Flutter repo's `BaseDataMapper`.
 */
export abstract class BaseDataMapper<Response, Model> {
  abstract map(response: Response): Model;
}
