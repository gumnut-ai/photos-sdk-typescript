// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';

/**
 * The users who uploaded a library's or an album's assets.
 */
export class Contributors extends APIResource {
  /**
   * Lists the users who uploaded a library's live assets, or the live assets in one
   * album, each with the number of those assets and a display name. Use it to name
   * an asset's `contributor_id`, and to offer a contributor filter: pass an entry's
   * `id` as `contributor_id` when listing, counting, clustering or searching assets.
   *
   * Ordered by `asset_count`, highest first. Only active accounts with live uploads
   * in the requested scope are listed, so a `contributor_id` with no entry here has
   * no display name to show. Assets with no recorded uploader, or uploaded by a
   * deactivated account, are not counted.
   *
   * **Pagination** is cursor-based: when `has_more` is true, pass the `id` of the
   * last contributor in `data` as `starting_after_id` to fetch the next page.
   */
  list(
    query: ContributorListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ContributorResponsesCursorPage, ContributorResponse> {
    return this._client.getAPIList('/api/contributors', CursorPage<ContributorResponse>, {
      query,
      ...options,
    });
  }
}

export type ContributorResponsesCursorPage = CursorPage<ContributorResponse>;

/**
 * A user who uploaded assets, with the number of those assets counted.
 */
export interface ContributorResponse {
  /**
   * User identifier
   */
  id: string;

  /**
   * Live (untrashed) assets this user uploaded: in the album when `album_id` is
   * given, otherwise in the library.
   */
  asset_count: number;

  /**
   * Public display name, when available
   */
  display_name: string | null;
}

export interface ContributorListParams extends CursorPageParams {
  /**
   * List only the contributors of assets in this album — the album's `album_` ID —
   * and count only those assets.
   */
  album_id?: string | null;

  /**
   * Library whose contributors to list. With all-library scope, this ID is optional
   * for a single live (non-trashed) library and required for multiple live
   * libraries. With a credential restricted to selected libraries, always pass an
   * allowed ID or the request returns 403.
   */
  library_id?: string | null;
}

export declare namespace Contributors {
  export {
    type ContributorResponse as ContributorResponse,
    type ContributorResponsesCursorPage as ContributorResponsesCursorPage,
    type ContributorListParams as ContributorListParams,
  };
}
